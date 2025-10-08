import { neon } from '@neondatabase/serverless';
import { config } from 'dotenv';

config({ path: '.env.local' });

const sql = neon(process.env.DATABASE_URL);

console.log('🔍 测试数据库连接...');
console.log('代理配置:');
console.log('  HTTP_PROXY:', process.env.HTTP_PROXY || '未设置');
console.log('  HTTPS_PROXY:', process.env.HTTPS_PROXY || '未设置');

try {
    const result = await sql`SELECT NOW() as current_time`;
    console.log('✅ 数据库连接成功！');
    console.log('当前时间:', result[0].current_time);
} catch (error) {
    console.error('❌ 数据库连接失败:', error.message);
    process.exit(1);
}
