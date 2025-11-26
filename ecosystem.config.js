module.exports = {
  apps: [
    {
      name: 'major-cronjob', // ชื่อแอป
      script: './dist/main.js', // ไฟล์ที่รันเมื่อแอปเริ่มต้น
      instances: 1,  // รันแค่ 1 instance
      exec_mode: 'fork',  // ใช้โหมด fork (ไม่ใช้ cluster)
      autorestart: true, // ให้รีสตาร์ทอัตโนมัติเมื่อแอปหยุดทำงาน
      watch: false, // ไม่ให้แอปติดตามไฟล์ (watch) และรีสตาร์ทเมื่อไฟล์เปลี่ยน
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      prestart: 'npm run build', // คำสั่ง build ก่อนที่จะเริ่มแอป
    },
  ],
};
