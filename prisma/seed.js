// prisma/seed.js — Database Seed Script
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Super Admin ────────────────────────────────────────────────────────────
  const adminPass = await bcrypt.hash('Admin@1234', 12);
  const superAdmin = await prisma.user.upsert({
    where: { email: 'admin@vedawellness.com' },
    update: {},
    create: {
      name: 'Super Admin',
      email: 'admin@vedawellness.com',
      password: adminPass,
      role: 'SUPER_ADMIN',
      isActive: true,
    },
  });
  console.log('✅ Super Admin created:', superAdmin.email);

  // ─── Demo Customer ──────────────────────────────────────────────────────────
  const customerPass = await bcrypt.hash('Customer@1234', 12);
  const customer = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      name: 'Priya Sharma',
      email: 'customer@example.com',
      password: customerPass,
      phone: '01700000001',
      role: 'CUSTOMER',
      isActive: true,
    },
  });
  console.log('✅ Demo customer created:', customer.email);

  // ─── Categories ─────────────────────────────────────────────────────────────
  const categories = [
    { name: 'Supplements', nameBn: 'সাপ্লিমেন্ট', slug: 'supplements', description: 'Natural herbal supplements', sortOrder: 1 },
    { name: 'Skin Care', nameBn: 'স্কিন কেয়ার', slug: 'skin-care', description: 'Ayurvedic skin care products', sortOrder: 2 },
    { name: 'Hair Care', nameBn: 'হেয়ার কেয়ার', slug: 'hair-care', description: 'Natural hair care solutions', sortOrder: 3 },
    { name: 'Immunity', nameBn: 'ইমিউনিটি', slug: 'immunity', description: 'Immunity booster products', sortOrder: 4 },
    { name: 'Wellness', nameBn: 'ওয়েলনেস', slug: 'wellness', description: 'Overall wellness products', sortOrder: 5 },
    { name: 'Digestive Health', nameBn: 'পাচনতন্ত্র', slug: 'digestive-health', description: 'Digestive wellness', sortOrder: 6 },
  ];

  const createdCats = {};
  for (const cat of categories) {
    const c = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: { ...cat, isActive: true },
    });
    createdCats[cat.slug] = c;
  }
  console.log('✅ Categories seeded:', Object.keys(createdCats).length);

  // ─── Brands ─────────────────────────────────────────────────────────────────
  const brands = [
    { name: 'Veda Wellness', slug: 'veda-wellness' },
    { name: 'HerboNature', slug: 'herbonature' },
    { name: 'AyurLeaf', slug: 'ayurleaf' },
  ];
  const createdBrands = {};
  for (const b of brands) {
    const brand = await prisma.brand.upsert({
      where: { slug: b.slug },
      update: {},
      create: { ...b, isActive: true },
    });
    createdBrands[b.slug] = brand;
  }
  console.log('✅ Brands seeded');

  // ─── Products ───────────────────────────────────────────────────────────────
  const products = [
    {
      name: 'Ashwagandha Capsules',
      slug: 'ashwagandha-capsules',
      sku: 'VW-ASH-001',
      description: 'Premium Ashwagandha root extract capsules. Reduces stress, boosts energy and improves stamina. Made from 100% pure Withania Somnifera root with standardized withanolides.',
      shortDesc: 'Stress Relief & Energy Booster',
      price: 599, comparePrice: 749, costPrice: 250,
      stock: 150, isFeatured: true, isNew: true,
      images: JSON.stringify(['/uploads/products/ashwagandha.jpg']),
      tags: 'stress,energy,immunity,sleep',
      categoryId: createdCats['supplements'].id,
      brandId: createdBrands['veda-wellness'].id,
    },
    {
      name: 'Neem Tulsi Face Wash',
      slug: 'neem-tulsi-face-wash',
      sku: 'VW-NTF-002',
      description: 'Gentle yet effective face wash with Neem and Tulsi extracts. Purifies skin, fights acne-causing bacteria, and leaves skin feeling fresh and clean.',
      shortDesc: 'Purifies Skin & Fights Acne',
      price: 349, comparePrice: 450, costPrice: 120,
      stock: 200, isFeatured: true, isNew: false,
      images: JSON.stringify(['/uploads/products/neem-facewash.jpg']),
      tags: 'skin,acne,face,cleanser',
      categoryId: createdCats['skin-care'].id,
      brandId: createdBrands['veda-wellness'].id,
    },
    {
      name: 'Triphala Churna',
      slug: 'triphala-churna',
      sku: 'VW-TRI-003',
      description: 'Traditional Triphala powder blend of three fruits — Amla, Bibhitaki, and Haritaki. Excellent for digestive health, detoxification, and overall wellness.',
      shortDesc: 'Detox & Digestive Wellness',
      price: 299, comparePrice: 399, costPrice: 100,
      stock: 300, isFeatured: true, isNew: false,
      images: JSON.stringify(['/uploads/products/triphala.jpg']),
      tags: 'digestive,detox,constipation,ayurveda',
      categoryId: createdCats['digestive-health'].id,
      brandId: createdBrands['herbonature'].id,
    },
    {
      name: 'Brahmi Hair Oil',
      slug: 'brahmi-hair-oil',
      sku: 'VW-BHO-004',
      description: 'Nourishing hair oil infused with Brahmi, Bhringraj, and Coconut oil. Strengthens hair roots, promotes growth, and prevents hair fall.',
      shortDesc: 'Strengthens & Promotes Growth',
      price: 449, comparePrice: 599, costPrice: 180,
      stock: 120, isFeatured: false, isNew: true,
      images: JSON.stringify(['/uploads/products/brahmi-oil.jpg']),
      tags: 'hair,growth,brahmi,bhringraj',
      categoryId: createdCats['hair-care'].id,
      brandId: createdBrands['ayurleaf'].id,
    },
    {
      name: 'Giloy Immunity Booster',
      slug: 'giloy-immunity-booster',
      sku: 'VW-GIL-005',
      description: 'Giloy (Guduchi) extract tablets for powerful immunity support. Fights infections, reduces inflammation, and supports liver health.',
      shortDesc: 'Powerful Immunity Shield',
      price: 499, comparePrice: 649, costPrice: 200,
      stock: 180, isFeatured: true, isNew: false,
      images: JSON.stringify(['/uploads/products/giloy.jpg']),
      tags: 'immunity,giloy,antioxidant,liver',
      categoryId: createdCats['immunity'].id,
      brandId: createdBrands['veda-wellness'].id,
    },
    {
      name: 'Turmeric Latte Mix',
      slug: 'turmeric-latte-mix',
      sku: 'VW-TLM-006',
      description: 'Golden milk mix with organic turmeric, black pepper, cinnamon and cardamom. Perfect anti-inflammatory morning ritual.',
      shortDesc: 'Golden Milk Anti-Inflammatory Blend',
      price: 399, comparePrice: 499, costPrice: 150,
      stock: 250, isFeatured: false, isNew: true,
      images: JSON.stringify(['/uploads/products/turmeric-latte.jpg']),
      tags: 'turmeric,golden milk,anti-inflammatory,wellness',
      categoryId: createdCats['wellness'].id,
      brandId: createdBrands['herbonature'].id,
    },
    {
      name: 'Kumkumadi Face Serum',
      slug: 'kumkumadi-face-serum',
      sku: 'VW-KFS-007',
      description: 'Luxurious Kumkumadi tailam-inspired face serum with saffron, sandalwood, and rose extracts. Brightens skin tone and reduces dark spots.',
      shortDesc: 'Brightening & Anti-Aging Serum',
      price: 899, comparePrice: 1200, costPrice: 350,
      stock: 80, isFeatured: true, isNew: true,
      images: JSON.stringify(['/uploads/products/kumkumadi.jpg']),
      tags: 'serum,brightening,saffron,anti-aging',
      categoryId: createdCats['skin-care'].id,
      brandId: createdBrands['veda-wellness'].id,
    },
    {
      name: 'Moringa Powder',
      slug: 'moringa-powder',
      sku: 'VW-MOR-008',
      description: 'Pure organic Moringa Oleifera leaf powder. Packed with vitamins, minerals, and antioxidants. Add to smoothies, juices, or food.',
      shortDesc: 'Superfood Nutrition Boost',
      price: 349, comparePrice: 450, costPrice: 130,
      stock: 200, isFeatured: false, isNew: false,
      images: JSON.stringify(['/uploads/products/moringa.jpg']),
      tags: 'moringa,superfood,vitamins,organic',
      categoryId: createdCats['supplements'].id,
      brandId: createdBrands['ayurleaf'].id,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, isActive: true },
    });
  }
  console.log('✅ Products seeded:', products.length);

  // ─── Delivery Charges ───────────────────────────────────────────────────────
  await prisma.deliveryCharge.upsert({
    where: { area: 'inside_dhaka' },
    update: {},
    create: { area: 'inside_dhaka', charge: 60, freeAbove: 1000 },
  });
  await prisma.deliveryCharge.upsert({
    where: { area: 'outside_dhaka' },
    update: {},
    create: { area: 'outside_dhaka', charge: 120, freeAbove: 1500 },
  });
  console.log('✅ Delivery charges seeded');

  // ─── Coupons ────────────────────────────────────────────────────────────────
  await prisma.coupon.upsert({
    where: { code: 'VEDA10' },
    update: {},
    create: {
      code: 'VEDA10', description: '10% off on all orders',
      type: 'PERCENTAGE', value: 10,
      minOrder: 500, maxDiscount: 200,
      usageLimit: 1000, isActive: true,
    },
  });
  await prisma.coupon.upsert({
    where: { code: 'WELCOME50' },
    update: {},
    create: {
      code: 'WELCOME50', description: '₹50 flat off for new users',
      type: 'FIXED', value: 50,
      minOrder: 300, isActive: true,
    },
  });
  console.log('✅ Coupons seeded');

  // ─── Banners ────────────────────────────────────────────────────────────────
  await prisma.banner.upsert({
    where: { id: 'banner-1' },
    update: {},
    create: {
      id: 'banner-1',
      title: 'Discover the Power of Ayurveda',
      subtitle: 'Ancient wisdom for modern life — 100% natural & safe',
      image: '/uploads/banners/hero-banner.jpg',
      link: '/products',
      isActive: true, sortOrder: 1,
    },
  });
  console.log('✅ Banners seeded');

  // ─── Site Settings ──────────────────────────────────────────────────────────
  const settings = [
    { key: 'site_name', value: 'Veda Wellness' },
    { key: 'site_tagline', value: 'Ancient wisdom for modern life' },
    { key: 'site_email', value: 'support@vedawellness.com' },
    { key: 'site_phone', value: '+880 1700-000000' },
    { key: 'site_address', value: 'Dhaka, Bangladesh' },
    { key: 'currency', value: '₹' },
    { key: 'currency_code', value: 'BDT' },
  ];
  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }
  console.log('✅ Site settings seeded');

  // ─── Demo Review ────────────────────────────────────────────────────────────
  const ashProd = await prisma.product.findUnique({ where: { slug: 'ashwagandha-capsules' } });
  if (ashProd) {
    await prisma.review.upsert({
      where: { userId_productId: { userId: customer.id, productId: ashProd.id } },
      update: {},
      create: {
        userId: customer.id,
        productId: ashProd.id,
        rating: 5,
        title: 'Amazing product!',
        body: 'I have been using it for a month and my stress levels have reduced significantly. Highly recommend!',
        isApproved: true,
      },
    });
  }
  console.log('✅ Reviews seeded');

  console.log('\n🎉 Database seeding complete!');
  console.log('─────────────────────────────────────────');
  console.log('🔑 Admin Login:    admin@vedawellness.com / Admin@1234');
  console.log('👤 Customer Login: customer@example.com  / Customer@1234');
  console.log('─────────────────────────────────────────');
}

main()
  .catch((e) => { console.error('❌ Seed error:', e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
