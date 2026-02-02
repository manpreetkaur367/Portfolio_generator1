#!/usr/bin/env node
const { Command } = require('commander');
const path = require('path');
const fs = require('fs-extra');
// inquirer v9+ is ESM; dynamically import to avoid require issues
let inquirer;
const generate = require('./generator');

const program = new Command();

program
  .name('ai-portfolio-generator')
  .description('Generate a portfolio site from a profile JSON and simple prompts')
  .option('-i, --input <file>', 'profile JSON input file', 'profile.json')
  .option('-o, --out <dir>', 'output directory', 'dist')
  .option('-t, --theme <name>', 'theme (light|dark)', 'light')
  .option('--static-only', 'only generate static HTML (no React)', false)
  .option('--ai', 'use AI refinement (requires OPENAI_API_KEY)', false)
  .action(async (opts) => {
    const cwd = process.cwd();
    const inputPath = path.isAbsolute(opts.input) ? opts.input : path.join(cwd, opts.input);
    if (!fs.existsSync(inputPath)) {
      console.log(`Profile not found at ${inputPath}. Creating a sample profile.json...`);
      const sample = fs.readFileSync(path.join(__dirname, '..', 'templates', 'sample_profile.json'), 'utf8');
      fs.writeFileSync(inputPath, sample, 'utf8');
      console.log('Sample profile.json created. Please edit it and run again.');
      process.exit(0);
    }

    const profile = fs.readJsonSync(inputPath);
    // load inquirer dynamically
    const inquirerModule = await import('inquirer');
    inquirer = inquirerModule.default || inquirerModule;
    const answers = await inquirer.prompt([
      { name: 'title', message: 'Site title', default: profile.name || 'My Portfolio' },
      { name: 'theme', message: 'Theme', type: 'list', choices: ['light', 'dark'], default: opts.theme },
    ]);

    const outDir = path.isAbsolute(opts.out) ? opts.out : path.join(cwd, opts.out);
    fs.ensureDirSync(outDir);

    await generate({ profile, outDir, theme: answers.theme, staticOnly: opts.staticOnly, useAI: opts.ai });
    console.log(`Generated site in ${outDir}`);
  });

program.parse(process.argv);
