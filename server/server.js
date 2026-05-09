/**
 * Invoicify Backend Server
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');
const session = require('express-session');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:3000';
const JWT_SECRET = process.env.JWT_SECRET || 'invoicify_super_secret_key_change_in_production';


console.log("GROQ KEY:", process.env.GROQ_API_KEY);

// --- Middleware ---
app.use(cors({
    origin: CLIENT_URL,
    credentials: true
}));

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

app.use(session({
    secret: 'invoicify_session_secret',
    resave: false,
    saveUninitialized: true
}));
app.use(passport.initialize());
app.use(passport.session());

// --- Database Setup ---
const db = new sqlite3.Database('./invoicify.db', (err) => {
  if (err) console.error(err.message);
  console.log('Connected to the SQLite database.');
});

// Initialize Tables & Seed
db.serialize(() => {
  // Users Table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT,
    email TEXT UNIQUE,
    password TEXT,
    avatar TEXT,
    plan TEXT DEFAULT 'free',
    role TEXT DEFAULT 'user',
    joinedDate TEXT,
    provider TEXT
  )`, (err) => {
      if (err) console.error("Error creating users table:", err);
      else {
          // Robust Migration: Try to add password column, ignore if it exists
          db.run("ALTER TABLE users ADD COLUMN password TEXT", (err) => {
              if (err && !err.message.includes("duplicate column")) {
                  console.error("Migration warning:", err.message);
              } else if (!err) {
                  console.log("Migration: 'password' column added to users table.");
              }
              // Seed admin after ensuring schema is correct
              seedAdmin();
          });
      }
  });

  // Documents Table
  db.run(`CREATE TABLE IF NOT EXISTS documents (
    id TEXT PRIMARY KEY,
    userId TEXT,
    type TEXT,
    title TEXT,
    lastModified TEXT,
    data TEXT,
    FOREIGN KEY(userId) REFERENCES users(id)
  )`);
});

// Seed Default Admin
const seedAdmin = () => {
    const adminEmail = 'admin@invoicify.com';
    db.get("SELECT * FROM users WHERE email = ?", [adminEmail], (err, row) => {
        if (!row) {
            console.log("Seeding default admin user...");
            const hashedPassword = bcrypt.hashSync('admin123', 10);
            const adminId = uuidv4();
            db.run(`INSERT INTO users (id, name, email, password, avatar, plan, role, joinedDate, provider) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [adminId, 'System Admin', adminEmail, hashedPassword, 'https://ui-avatars.com/api/?name=System+Admin&background=000&color=fff', 'premium', 'admin', new Date().toISOString(), 'local'],
                (err) => {
                    if (err) console.error("Error seeding admin:", err.message);
                }
            );
        }
    });
};

// --- Passport Config ---
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

const findOrCreateOAuthUser = (profile, provider, done) => {
    const email = profile.emails && profile.emails[0] ? profile.emails[0].value : `${profile.id}@${provider}.com`;
    const avatar = profile.photos && profile.photos[0] ? profile.photos[0].value : '';
    const name = profile.displayName || profile.name?.givenName || 'User';

    db.get("SELECT * FROM users WHERE email = ?", [email], (err, row) => {
        if (err) return done(err);
        if (row) return done(null, row);

        const newUser = {
            id: uuidv4(),
            name, email, avatar,
            plan: 'free', role: 'user',
            joinedDate: new Date().toISOString(),
            provider
        };
        db.run("INSERT INTO users (id, name, email, avatar, plan, role, joinedDate, provider) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [newUser.id, newUser.name, newUser.email, newUser.avatar, newUser.plan, newUser.role, newUser.joinedDate, newUser.provider],
            (err) => {
                if (err) return done(err);
                return done(null, newUser);
            }
        );
    });
};

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    passport.use(new GoogleStrategy({
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: "/api/auth/google/callback"
    }, (accessToken, refreshToken, profile, cb) => findOrCreateOAuthUser(profile, 'google', cb)));
}

if (process.env.FACEBOOK_APP_ID && process.env.FACEBOOK_APP_SECRET) {
    passport.use(new FacebookStrategy({
        clientID: process.env.FACEBOOK_APP_ID,
        clientSecret: process.env.FACEBOOK_APP_SECRET,
        callbackURL: "/api/auth/facebook/callback",
        profileFields: ['id', 'displayName', 'photos', 'email']
    }, (accessToken, refreshToken, profile, cb) => findOrCreateOAuthUser(profile, 'facebook', cb)));
}

// --- Middleware ---
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') return res.sendStatus(403);
    next();
};

// --- ROUTES ---

// 1. Local Login
app.post('/api/auth/login-local', (req, res) => {
    const { email, password } = req.body;
    db.get("SELECT * FROM users WHERE email = ?", [email], (err, user) => {
        if (err) {
            console.error("Login DB Error:", err);
            return res.status(500).json({ error: "Database error" });
        }
        if (!user) return res.status(401).json({ error: "Invalid credentials" });
        
        if (!user.password) {
            // User exists but has no password (maybe created via OAuth)
            return res.status(401).json({ error: "Please login with Google/Facebook or reset password." });
        }

        if (!bcrypt.compareSync(password, user.password)) {
            return res.status(401).json({ error: "Invalid credentials" });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '24h' });
        const { password: _, ...userWithoutPass } = user;
        res.json({ user: userWithoutPass, token });
    });
});

// 2. OAuth Routes
app.get('/api/auth/google', (req, res, next) => {
    if (!process.env.GOOGLE_CLIENT_ID) return res.status(500).send('Google Auth not configured.');
    passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});
app.get('/api/auth/google/callback', passport.authenticate('google', { failureRedirect: CLIENT_URL + '?error=login_failed' }),
  (req, res) => {
    const token = jwt.sign({ id: req.user.id, role: req.user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.redirect(`${CLIENT_URL}?token=${token}`);
  }
);
app.get('/api/auth/facebook', (req, res, next) => {
    if (!process.env.FACEBOOK_APP_ID) return res.status(500).send('Facebook Auth not configured.');
    passport.authenticate('facebook', { scope: ['email'] })(req, res, next);
});
app.get('/api/auth/facebook/callback', passport.authenticate('facebook', { failureRedirect: CLIENT_URL + '?error=login_failed' }),
  (req, res) => {
    const token = jwt.sign({ id: req.user.id, role: req.user.role }, JWT_SECRET, { expiresIn: '24h' });
    res.redirect(`${CLIENT_URL}?token=${token}`);
  }
);

// 3. User Routes
app.get('/api/user/me', authenticateToken, (req, res) => {
  db.get("SELECT id, name, email, avatar, plan, role, joinedDate, provider FROM users WHERE id = ?", [req.user.id], (err, row) => {
    if (err || !row) return res.sendStatus(404);
    res.json(row);
  });
});

app.post('/api/user/upgrade', authenticateToken, (req, res) => {
  db.run("UPDATE users SET plan = 'premium' WHERE id = ?", [req.user.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    db.get("SELECT id, name, email, avatar, plan, role, joinedDate, provider FROM users WHERE id = ?", [req.user.id], (err, row) => res.json(row));
  });
});

// 4. Document Routes (CRUD)
app.get('/api/documents', authenticateToken, (req, res) => {
  db.all("SELECT id, type, title, lastModified, data FROM documents WHERE userId = ? ORDER BY lastModified DESC", [req.user.id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const documents = rows.map(doc => ({ ...doc, data: JSON.parse(doc.data) }));
    res.json(documents);
  });
});

app.post('/api/documents', authenticateToken, (req, res) => {
  const { id, type, title, lastModified, data } = req.body;
  
  if (!id || !data) {
      return res.status(400).json({ error: "Missing required fields" });
  }

  const dataString = typeof data === 'string' ? data : JSON.stringify(data);

  db.get("SELECT id FROM documents WHERE id = ? AND userId = ?", [id, req.user.id], (err, row) => {
      if (err) return res.status(500).json({ error: err.message });

      if (row) {
          db.run("UPDATE documents SET title = ?, lastModified = ?, data = ? WHERE id = ?", 
            [title, lastModified, dataString, id], 
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                res.json(req.body);
            }
          );
      } else {
          db.run("INSERT INTO documents (id, userId, type, title, lastModified, data) VALUES (?, ?, ?, ?, ?, ?)",
            [id, req.user.id, type, title, lastModified, dataString],
            function(err) {
                if (err) return res.status(500).json({ error: err.message });
                res.json(req.body);
            }
          );
      }
  });
});

app.delete('/api/documents/:id', authenticateToken, (req, res) => {
    db.run("DELETE FROM documents WHERE id = ? AND userId = ?", [req.params.id, req.user.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.sendStatus(200);
    });
});

// 5. Admin Routes
app.get('/api/admin/users', authenticateToken, requireAdmin, (req, res) => {
    db.all("SELECT id, name, email, avatar, plan, role, joinedDate, provider FROM users ORDER BY joinedDate DESC", (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

app.post('/api/admin/users', authenticateToken, requireAdmin, (req, res) => {
    const { name, email, password, role, plan } = req.body;
    
    // Validate Input
    if (!email || !password || !name) {
        return res.status(400).json({ error: "Name, Email and Password are required" });
    }

    // Check if user exists
    db.get("SELECT id FROM users WHERE email = ?", [email], (err, row) => {
        if (err) {
             console.error("DB Error checking user:", err);
             return res.status(500).json({ error: "Database error checking user" });
        }
        if (row) {
             return res.status(400).json({ error: "User with this email already exists" });
        }

        const id = uuidv4();
        const hashedPassword = bcrypt.hashSync(password, 10);
        const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`;
        const joinedDate = new Date().toISOString();

        console.log(`Creating user: ${name} (${email})`);

        db.run(`INSERT INTO users (id, name, email, password, avatar, plan, role, joinedDate, provider) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'local')`,
            [id, name, email, hashedPassword, avatar, plan || 'free', role || 'user', joinedDate],
            function(err) {
                if (err) {
                    console.error("INSERT ERROR:", err.message);
                    return res.status(500).json({ error: "Failed to create user in DB: " + err.message });
                }
                console.log("User created successfully with ID:", id);
                res.json({ id, name, email, avatar, plan, role, joinedDate, provider: 'local' });
            }
        );
    });
});

app.put('/api/admin/users/:id', authenticateToken, requireAdmin, (req, res) => {
    const { id } = req.params;
    const { name, email, role, plan } = req.body;
    
    let fields = [];
    let params = [];
    if (name) { fields.push("name = ?"); params.push(name); }
    if (email) { fields.push("email = ?"); params.push(email); }
    if (role) { fields.push("role = ?"); params.push(role); }
    if (plan) { fields.push("plan = ?"); params.push(plan); }
    
    if (fields.length === 0) return res.sendStatus(400);
    params.push(id);

    db.run(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, params, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true });
    });
});

app.delete('/api/admin/users/:id', authenticateToken, requireAdmin, (req, res) => {
    const { id } = req.params;
    if (id === req.user.id) return res.status(400).json({ error: "Cannot delete yourself" });

    db.run("DELETE FROM users WHERE id = ?", [id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.sendStatus(200);
    });
});

app.get('/api/admin/stats', authenticateToken, requireAdmin, (req, res) => {
    const p1 = new Promise(resolve => db.get("SELECT COUNT(*) as count FROM users", (e, r) => resolve(r?.count || 0)));
    const p2 = new Promise(resolve => db.get("SELECT COUNT(*) as count FROM users WHERE plan = 'premium'", (e, r) => resolve(r?.count || 0)));
    const p3 = new Promise(resolve => db.get("SELECT COUNT(*) as count FROM users WHERE plan = 'free'", (e, r) => resolve(r?.count || 0)));
    const p4 = new Promise(resolve => db.get("SELECT COUNT(*) as count FROM users WHERE plan = 'premium'", (e, r) => resolve((r?.count || 0) * 9.99)));

    Promise.all([p1, p2, p3, p4]).then(results => {
        res.json({
            totalUsers: results[0],
            activePremium: results[1],
            activeFree: results[2],
            revenue: Math.floor(results[3] * 100) / 100
        });
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));