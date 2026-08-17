import { execSync } from 'child_process';

const seedFiles = [
  'seedUsers.ts',
  'seedSchemes.ts',
  'seedEligibilityRules.ts',
  'seedDocumentRequirements.ts',
  'seedLanguageContent.ts',
];

console.log('🌱 Running all seeders in order...\n');

for (const file of seedFiles) {
  console.log(`▶ Running ${file}...`);
  // Intentionally not using __dirname or import.meta.url here — both behave inconsistently
  // depending on how ts-node detects the module system on a given machine. Since npm run seed
  // is always invoked from inside the database/ folder, execSync's default cwd already works.
  execSync(`npx ts-node seeders/${file}`, { stdio: 'inherit' });
}

console.log('\n🎉 All seeders completed successfully');