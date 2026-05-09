import fs from 'fs';
const files = [
  'components/templates/resume/ResumeVariants.tsx',
  'components/templates/resume/ResumeVariants2.tsx',
  'components/templates/resume/ModernResume.tsx',
  'components/templates/resume/ClassicResume.tsx'
];

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/key=\{exp\.id\}/g, "key={exp.id || `exp-${i}`}");
  content = content.replace(/key=\{edu\.id\}/g, "key={edu.id || `edu-${i}`}");
  
  // Wait, the index variable in map might be `i`, `index`, or missing!
  // If we just inject index, we need to ensure the map uses it.
  
}
