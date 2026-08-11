require('dotenv').config({ path: '.env' });
const mysql = require('mysql2/promise');

(async () => {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  });

  await c.query("UPDATE site_profile SET resume_url='/assets/Priyarajsinh_Resume.pdf', linkedin_url='https://www.linkedin.com/in/valapriyarajsinh/' WHERE id=1");
  await c.query("UPDATE projects SET github_url='https://github.com/valapriyarajsinh/Evoting-App' WHERE slug='e-voting-blockchain'");
  await c.query("UPDATE social_links SET url='https://www.linkedin.com/in/valapriyarajsinh/' WHERE platform='LinkedIn'");
  
  console.log('All DB updates done!');
  await c.end();
  process.exit(0);
})();
