const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const propertyApps = await prisma.propertyApplication.findMany();
  console.log('Property:', propertyApps);
  const experienceApps = await prisma.experienceApplication.findMany();
  console.log('Experience:', experienceApps);
  const artisanApps = await prisma.artisanApplication.findMany();
  console.log('Artisan:', artisanApps);
}

main().catch(console.error).finally(()=>prisma.$disconnect());
