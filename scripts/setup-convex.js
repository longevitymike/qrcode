#!/usr/bin/env node

/**
 * Setup script for Convex database
 * This script helps initialize the Convex project and set up the database
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function log(message) {
  console.log(`🔧 ${message}`);
}

function error(message) {
  console.error(`❌ ${message}`);
}

function success(message) {
  console.log(`✅ ${message}`);
}

function runCommand(command, description) {
  try {
    log(description);
    execSync(command, { stdio: 'inherit' });
    success(`${description} completed`);
  } catch (err) {
    error(`Failed to ${description.toLowerCase()}: ${err.message}`);
    process.exit(1);
  }
}

function main() {
  console.log('🚀 Setting up Convex for QR Code Generator\n');

  // Check if we're in the right directory
  const packageJsonPath = path.join(process.cwd(), 'package.json');
  if (!fs.existsSync(packageJsonPath)) {
    error('package.json not found. Please run this script from the project root.');
    process.exit(1);
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  if (packageJson.name !== '@yp/qr-generator') {
    error('This script should be run from the QR Generator project root.');
    process.exit(1);
  }

  // Check if convex.json exists
  if (!fs.existsSync('convex.json')) {
    error('convex.json not found. The Convex configuration should already be created.');
    process.exit(1);
  }

  // Install Convex CLI globally if not present
  try {
    execSync('npx convex --version', { stdio: 'pipe' });
    success('Convex CLI is available');
  } catch {
    runCommand('npm install -g convex', 'Installing Convex CLI');
  }

  // Check if .env.local exists and has Convex configuration
  const envPath = '.env.local';
  if (!fs.existsSync(envPath)) {
    error('.env.local file not found. Please create it first.');
    process.exit(1);
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  if (!envContent.includes('CONVEX_DEPLOYMENT') || !envContent.includes('NEXT_PUBLIC_CONVEX_URL')) {
    error('Please configure CONVEX_DEPLOYMENT and NEXT_PUBLIC_CONVEX_URL in .env.local');
    console.log('\nTo get these values:');
    console.log('1. Go to https://dashboard.convex.dev');
    console.log('2. Create a new project or select existing one');
    console.log('3. Copy the deployment URL and add to .env.local');
    console.log('4. Run: npx convex dev');
    process.exit(1);
  }

  // Generate Convex files
  log('Generating Convex files...');
  try {
    runCommand('npx convex codegen', 'Generating Convex types and API');
  } catch {
    error('Failed to generate Convex files. Make sure your deployment is configured.');
    console.log('\nTry running: npx convex dev');
    process.exit(1);
  }

  // Create initial data (optional)
  const createSampleData = process.argv.includes('--sample-data');
  if (createSampleData) {
    log('Creating sample data...');
    // You could add sample data creation here
    success('Sample data created (placeholder)');
  }

  console.log('\n🎉 Convex setup complete!');
  console.log('\nNext steps:');
  console.log('1. Run: npx convex dev (to start the development server)');
  console.log('2. Configure authentication in your app');
  console.log('3. Test the QR code generation and analytics');
  console.log('4. Deploy to production when ready');
  
  console.log('\n📖 Useful commands:');
  console.log('- npx convex dev: Start development server');
  console.log('- npx convex dashboard: Open Convex dashboard');
  console.log('- npx convex deploy: Deploy to production');
  console.log('- npx convex logs: View function logs');
}

if (require.main === module) {
  main();
}