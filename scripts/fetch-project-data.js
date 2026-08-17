const fs = require('fs');
const https = require('https');
const path = require('path');

const files = [
  {
    url: 'https://raw.githubusercontent.com/TejasG-007/ProjectData/refs/heads/main/projectdata.json',
    filename: 'projectdata.json'
  },
  {
    url: 'https://raw.githubusercontent.com/TejasG-007/ProjectData/refs/heads/main/poshan_calculator.json',
    filename: 'poshan_calculator.json'
  },
  {
    url: 'https://raw.githubusercontent.com/TejasG-007/ProjectData/refs/heads/main/privacy_policy.json',
    filename: 'privacy_policy.json'
  }
];

const publicDir = path.join(__dirname, '../public');

if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode === 429) {
        reject(new Error(`Failed to download ${url}. Status code: 429 (Too Many Requests). Please verify GitHub availability/rate limits and try the deployment again.`));
        return;
      }
      if (res.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}. Status code: ${res.statusCode}`));
        return;
      }

      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          if (!data || data.trim() === '') {
            reject(new Error(`Empty response from ${url}`));
            return;
          }
          JSON.parse(data); // Validate JSON
          fs.writeFileSync(dest, data);
          console.log(`Downloaded and saved ${path.basename(dest)}`);
          resolve();
        } catch (e) {
          reject(new Error(`Invalid JSON in ${url}: ${e.message}`));
        }
      });
    }).on('error', (err) => {
      reject(new Error(`Network failure downloading ${url}: ${err.message}`));
    });
  });
}

async function main() {
  console.log('Fetching latest project data from GitHub...');
  try {
    for (const file of files) {
      await downloadFile(file.url, path.join(publicDir, file.filename));
    }
    console.log('Successfully fetched all project data.');
  } catch (err) {
    console.error('\x1b[31m%s\x1b[0m', err.message);
    process.exit(1);
  }
}

main();
