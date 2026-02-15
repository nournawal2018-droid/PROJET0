const fs = require('fs');
const path = require('path');

const AGENTS_DIR = path.join(__dirname, '../.claude/agents');
const SKILLS_DIR = path.join(__dirname, '../.claude/skills');

function loadAgents() {
  const agents = {};
  if (!fs.existsSync(AGENTS_DIR)) return agents;

  const files = fs.readdirSync(AGENTS_DIR);
  files.forEach(file => {
    if (file.endsWith('.md')) {
      const name = path.basename(file, '.md');
      const content = fs.readFileSync(path.join(AGENTS_DIR, file), 'utf8');
      agents[name] = content;
    }
  });
  return agents;
}

function loadSkills() {
  const skills = {};
  if (!fs.existsSync(SKILLS_DIR)) return skills;

  const dirs = fs.readdirSync(SKILLS_DIR);
  dirs.forEach(dir => {
    const skillPath = path.join(SKILLS_DIR, dir);
    if (fs.statSync(skillPath).isDirectory()) {
      skills[dir] = skillPath;
    }
  });
  return skills;
}

module.exports = {
  loadAgents,
  loadSkills
};
