const prisma = require('../src/config/database')

async function seed() {
  console.log('开始更新商品数据（含多语言）...')

  // 更新商品图片和多语言内容
  const updates = [
    {
      id: 1,
      name: '皇家狗粮 成犬通用型 2kg',
      nameEn: 'Royal Canin Adult Dog Food 2kg',
      nameJa: 'ロイヤルカナン 成犬用ドッグフード 2kg',
      desc: '法国皇家专业犬粮，均衡营养配方，呵护爱犬健康',
      descEn: 'Professional dog food from France, balanced nutrition formula for your dog\'s health',
      descJa: 'フランスのロイヤルカナン専用ドッグフード、バランスの取れた栄養処方',
      content: '<h2>产品特点</h2><p>法国皇家专业犬粮，采用均衡营养配方，特别为成犬设计。富含优质蛋白质、维生素和矿物质，帮助维持爱犬的日常健康需求。</p><h2>主要成分</h2><p>脱水禽肉蛋白、动物脂肪、大米、小麦、植物蛋白、矿物质、鱼油等。</p><h2>喂食建议</h2><p>根据狗狗体重和活动量调整喂食量，确保随时有充足的饮水。</p>',
      contentEn: '<h2>Product Features</h2><p>Professional dog food from Royal Canin, France. Balanced nutrition formula specially designed for adult dogs. Rich in high-quality protein, vitamins and minerals.</p><h2>Main Ingredients</h2><p>Dehydrated poultry protein, animal fats, rice, wheat, plant protein, minerals, fish oil, etc.</p>',
      contentJa: '<h2>製品の特徴</h2><p>フランスのロイヤルカナン専門ドッグフード。成犬用に特別に設計されたバランスの取れた栄養処方。</p><h2>主な成分</h2><p>脱水家禽タンパク質、動物性脂肪、米、小麦、植物性タンパク質、ミネラル、魚油など。</p>',
      mainImage: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=400&h=400&fit=crop'
    },
    {
      id: 2,
      name: '渴望六种鱼猫粮 1.8kg',
      nameEn: 'Orijen Six Fish Cat Food 1.8kg',
      nameJa: 'オリジン シックスフィッシュ キャットフード 1.8kg',
      desc: '加拿大原装进口，高品质野生鱼肉配方，营养美味',
      descEn: 'Imported from Canada, high-quality wild fish formula, nutritious and delicious',
      descJa: 'カナダ直輸入、高品質な野生魚の処方、栄養豊富で美味しい',
      content: '<h2>产品特点</h2><p>渴望六种鱼猫粮采用加拿大野生捕获的六种深海鱼制作，富含Omega-3脂肪酸，为猫咪提供优质蛋白和营养。</p><h2>主要成分</h2><p>新鲜沙丁鱼、新鲜鲭鱼、新鲜比目鱼、新鲜安康鱼等。</p>',
      contentEn: '<h2>Product Features</h2><p>Orijen Six Fish is made with six types of wild-caught fish from Canada, rich in Omega-3 fatty acids.</p><h2>Main Ingredients</h2><p>Fresh sardines, mackerel, flounder, monkfish, etc.</p>',
      contentJa: '<h2>製品の特徴</h2><p>オリジンシックスフィッシュはカナダの野生の魚6種類を使用し、オメガ3脂肪酸が豊富です。</p>',
      mainImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop'
    },
    {
      id: 3,
      name: '冠能小型犬幼犬粮 2kg',
      nameEn: 'Purina Pro Plan Small Puppy Food 2kg',
      nameJa: 'ピュリナ プロプラン 子犬用フード 2kg',
      desc: '雀巢冠能专业配方，专为小型犬幼犬设计，促进发育',
      descEn: 'Nestle Pro Plan professional formula, specially designed for small breed puppies',
      descJa: 'ネスレプロプラン専門処方、小型犬の子犬用に特別設計',
      content: '<h2>产品特点</h2><p>雀巢冠能专业配方，专为小型犬幼犬设计。富含DHA，促进大脑和视力发育。抗氧化配方增强免疫力。</p>',
      contentEn: '<h2>Product Features</h2><p>Nestle Pro Plan professional formula designed for small breed puppies. Rich in DHA for brain and vision development.</p>',
      contentJa: '<h2>製品の特徴</h2><p>ネスレプロプラン専門処方、小型犬の子犬用。DHA配合で脳と視力の発育を促進。</p>',
      mainImage: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=400&h=400&fit=crop'
    },
    {
      id: 4,
      name: '伟嘉成猫猫粮 1.5kg',
      nameEn: 'Whiskas Adult Cat Food 1.5kg',
      nameJa: 'ウィスカス 成猫用キャットフード 1.5kg',
      desc: '经典猫粮品牌，美味可口，营养均衡，猫咪最爱',
      descEn: 'Classic cat food brand, delicious and nutritionally balanced',
      descJa: '定番のキャットフードブランド、美味しく栄養バランスが良い',
      content: '<h2>产品特点</h2><p>伟嘉是经典猫粮品牌，采用美味可口的配方，营养均衡，是猫咪的最爱。</p>',
      contentEn: '<h2>Product Features</h2><p>Whiskas is a classic cat food brand with delicious and nutritionally balanced formula.</p>',
      contentJa: '<h2>製品の特徴</h2><p>ウィスカスは定番のキャットフードブランド、美味しく栄養バランスが良い処方。</p>',
      mainImage: 'https://images.unsplash.com/photo-1495360010543-f7672679f582?w=400&h=400&fit=crop'
    },
    {
      id: 5,
      name: '狗狗磨牙棒 牛皮卷',
      nameEn: 'Dog Chew Sticks Rawhide Rolls',
      nameJa: '犬用かじり骨 牛皮ロール',
      desc: '天然牛皮制作，洁齿健齿，消磨时间，狗狗必备零食',
      descEn: 'Made from natural rawhide, cleans teeth, perfect treat for dogs',
      descJa: '天然牛皮製、歯をきれいにし、時間をつぶす、犬に必須のおやつ',
      content: '<h2>产品特点</h2><p>采用天然牛皮制作，帮助狗狗洁齿健齿，消磨时间，是狗狗必备的零食玩具。</p>',
      contentEn: '<h2>Product Features</h2><p>Made from natural rawhide, helps clean teeth and keeps dogs entertained.</p>',
      contentJa: '<h2>製品の特徴</h2><p>天然牛皮製、歯の健康を保ち、犬を楽しませます。</p>',
      mainImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop'
    },
    {
      id: 6,
      name: '猫条零食 金枪鱼味',
      nameEn: 'Cat Treat Sticks Tuna Flavor',
      nameJa: '猫用おやつ スティック ツナ味',
      desc: '新鲜金枪鱼制作，猫咪最爱的美味零食，营养又解馋',
      descEn: 'Made with fresh tuna, cats\' favorite delicious treat',
      descJa: '新鮮なマグロ使用、猫が大好きな美味しいおやつ',
      content: '<h2>产品特点</h2><p>采用新鲜金枪鱼制作，口感细腻，是猫咪最爱的美味零食，既营养又解馋。</p>',
      contentEn: '<h2>Product Features</h2><p>Made with fresh tuna, smooth texture, cats\' favorite treat.</p>',
      contentJa: '<h2>製品の特徴</h2><p>新鮮なマグロ使用、滑らかな食感、猫が大好きなおやつ。</p>',
      mainImage: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=400&fit=crop'
    },
    {
      id: 7,
      name: '猫砂 豆腐砂 6L装',
      nameEn: 'Tofu Cat Litter 6L',
      nameJa: '豆腐猫砂 6L',
      desc: '天然豆腐渣制作，快速结团，除臭效果好，可冲厕所',
      descEn: 'Made from natural tofu, fast clumping, great odor control, flushable',
      descJa: '天然豆腐使用、素早く固まり、消臭効果が高く、トイレに流せる',
      content: '<h2>产品特点</h2><p>采用天然豆腐渣制作，快速结团，除臭效果极佳，可直接冲入厕所，环保便捷。</p>',
      contentEn: '<h2>Product Features</h2><p>Made from natural tofu residue, fast clumping, excellent odor control, flushable.</p>',
      contentJa: '<h2>製品の特徴</h2><p>天然豆腐かす使用、素早く固まり、優れた消臭効果、トイレに流せます。</p>',
      mainImage: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=400&fit=crop'
    },
    {
      id: 8,
      name: '宠物沐浴露 除臭香波',
      nameEn: 'Pet Shampoo Deodorizing',
      nameJa: 'ペット用シャンプー 消臭',
      desc: '温和植物配方，持久留香，去污除味，温和不刺激',
      descEn: 'Gentle plant formula, long-lasting fragrance, removes dirt and odors',
      descJa: '穏やかな植物処方、長持ちする香り、汚れと臭いを除去',
      content: '<h2>产品特点</h2><p>采用温和植物配方，持久留香，有效去除污垢和异味，温和不刺激宠物皮肤。</p>',
      contentEn: '<h2>Product Features</h2><p>Gentle plant formula with long-lasting fragrance, effectively removes dirt and odors.</p>',
      contentJa: '<h2>製品の特徴</h2><p>穏やかな植物処方、長持ちする香り、汚れと臭いを効果的に除去。</p>',
      mainImage: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=400&fit=crop'
    },
    {
      id: 9,
      name: '猫抓板 瓦楞纸猫爪板',
      nameEn: 'Cat Scratching Board Cardboard',
      nameJa: '猫用爪とぎボード ダンボール',
      desc: '优质瓦楞纸制作，耐抓耐磨，保护家具，猫咪必备',
      descEn: 'Quality cardboard, durable, protects furniture, essential for cats',
      descJa: '高品質ダンボール、耐久性があり、家具を保護、猫に必須',
      content: '<h2>产品特点</h2><p>采用优质瓦楞纸制作，耐抓耐磨，帮助猫咪磨爪，保护家具不受损坏。</p>',
      contentEn: '<h2>Product Features</h2><p>Quality cardboard construction, durable, helps cats scratch and protects furniture.</p>',
      contentJa: '<h2>製品の特徴</h2><p>高品質ダンボール製、耐久性があり、猫の爪とぎを助け、家具を保護。</p>',
      mainImage: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=400&h=400&fit=crop'
    },
    {
      id: 10,
      name: '狗狗飞盘 户外玩具',
      nameEn: 'Dog Frisbee Outdoor Toy',
      nameJa: '犬用フリスビー アウトドアトイ',
      desc: '环保TPR材质，耐咬耐用，户外互动神器，训练好帮手',
      descEn: 'Eco-friendly TPR material, durable, great for outdoor play and training',
      descJa: '環境に優しいTPR素材、耐久性があり、アウトドア遊びとトレーニングに最適',
      content: '<h2>产品特点</h2><p>采用环保TPR材质，耐咬耐用，是户外互动的神器，也是训练狗狗的好帮手。</p>',
      contentEn: '<h2>Product Features</h2><p>Eco-friendly TPR material, durable, perfect for outdoor interaction and dog training.</p>',
      contentJa: '<h2>製品の特徴</h2><p>環境に優しいTPR素材、耐久性があり、アウトドア遊びと犬のトレーニングに最適。</p>',
      mainImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=400&fit=crop'
    },
    {
      id: 11,
      name: '宠物钙片 营养补充剂 200片',
      nameEn: 'Pet Calcium Tablets 200 Count',
      nameJa: 'ペット用カルシウム錠剤 200錠',
      desc: '高钙配方，强健骨骼牙齿，促进发育，增强体质',
      descEn: 'High calcium formula, strengthens bones and teeth, promotes growth',
      descJa: '高カルシウム処方、骨と歯を強化、成長を促進',
      content: '<h2>产品特点</h2><p>采用高钙配方，帮助强健骨骼和牙齿，促进宠物发育，增强体质。</p>',
      contentEn: '<h2>Product Features</h2><p>High calcium formula helps strengthen bones and teeth, promotes pet growth.</p>',
      contentJa: '<h2>製品の特徴</h2><p>高カルシウム処方、骨と歯を強化し、ペットの成長を促進します。</p>',
      mainImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop'
    },
    {
      id: 12,
      name: '宠物益生菌 肠道调理',
      nameEn: 'Pet Probiotics Gut Health',
      nameJa: 'ペット用プロバイオティクス 腸内ケア',
      desc: '活性益生菌配方，调理肠胃，增强免疫，改善便便',
      descEn: 'Active probiotics formula, supports gut health and immune system',
      descJa: '活性プロバイオティクス処方、腸内環境を整え、免疫力を強化',
      content: '<h2>产品特点</h2><p>采用活性益生菌配方，帮助调理肠胃，增强免疫力，改善便便质量。</p>',
      contentEn: '<h2>Product Features</h2><p>Active probiotics formula helps support gut health and immune system.</p>',
      contentJa: '<h2>製品の特徴</h2><p>活性プロバイオティクス処方、腸内環境を整え、免疫力をサポート。</p>',
      mainImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=400&fit=crop'
    }
  ]

  for (const item of updates) {
    await prisma.product.update({
      where: { id: item.id },
      data: {
        name: item.name,
        nameEn: item.nameEn,
        nameJa: item.nameJa,
        desc: item.desc,
        descEn: item.descEn,
        descJa: item.descJa,
        content: item.content,
        contentEn: item.contentEn,
        contentJa: item.contentJa,
        mainImage: item.mainImage
      }
    })
  }

  console.log(`✓ 更新了 ${updates.length} 个商品（含多语言）`)
  console.log('\n数据更新完成!')
  await prisma.$disconnect()
}

seed().catch(e => {
  console.error(e)
  process.exit(1)
})
