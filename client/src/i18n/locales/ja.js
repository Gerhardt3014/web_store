export default {
  // 共通
  common: {
    home: 'ホーム',
    products: '全商品',
    cart: 'カート',
    orders: '注文履歴',
    profile: 'マイページ',
    login: 'ログイン',
    logout: 'ログアウト',
    register: '登録',
    submit: '送信',
    cancel: 'キャンセル',
    save: '保存',
    delete: '削除',
    edit: '編集',
    add: '追加',
    search: '検索',
    loading: '読み込み中...',
    success: '成功',
    error: 'エラー',
    confirm: '確認',
    back: '戻る',
    total: '合計',
    price: '価格',
    quantity: '数量',
    status: 'ステータス',
    action: '操作',
    all: 'すべて',
    yes: 'はい',
    no: 'いいえ',
    select: '選択'
  },

  // ナビゲーション
  nav: {
    slogan: 'ペットをもっと幸せに',
    categories: 'カテゴリー',
    customerService: 'カスタマーサービス',
    followUs: 'フォローする',
    returnPolicy: '返品ポリシー',
    shipping: '配送について',
    contactUs: 'お問い合わせ'
  },

  // ホーム
  home: {
    hero: {
      title: 'PetJoy ペットショップ',
      subtitle: '専門ペット用品プラットフォーム、すべてのペットに幸せな生活を',
      cta: '今すぐショッピング',
      learnMore: '詳細を見る'
    },
    categories: {
      title: '人気カテゴリー',
      dogFood: 'ドッグフード',
      catFood: 'キャットフード',
      toys: 'おもちゃ',
      cleaning: 'ケア用品',
      snacks: 'おやつ',
      health: '健康用品'
    },
    products: {
      title: '人気商品',
      addToCart: 'カートに入れる',
      newTag: '新着',
      discountTag: 'セール'
    },
    stats: {
      users: '満足ユーザー',
      products: '商品数',
      orders: '注文数'
    }
  },

  // 商品
  product: {
    addToCart: 'カートに入れる',
    buyNow: '今すぐ購入',
    stock: '在庫',
    sales: '販売数',
    description: '商品説明',
    specifications: '商品仕様',
    notFound: '商品が見つかりません',
    backToList: '商品一覧へ',
    quality: '品質保証',
    fastShipping: '迅速配送',
    warranty: 'アフターサービス',
    noDescription: '詳細なし',
    specName: '商品名',
    specCategory: 'カテゴリー',
    specPrice: '価格',
    specStock: '在庫数',
    units: '個',
    relatedProducts: '関連商品',
    addSuccess: '追加成功',
    addedToCart: 'がカートに追加されました',
    continueShopping: '買い物を続ける',
    goToCart: 'カートへ',
    pleaseLogin: 'ログインしてください',
    loginHint: '購入にはログインが必要です'
  },

  // カート
  cartPage: {
    title: 'ショッピングカート',
    empty: 'カートは空です',
    goShopping: '買い物に行く',
    selectAll: '全選択',
    subtotal: '小計',
    checkout: 'レジへ進む',
    selectedItems: '{count}点選択中'
  },

  // 決済
  checkout: {
    title: '注文確認',
    shippingAddress: '配送先住所',
    manageAddress: '住所管理',
    noAddress: '住所が登録されていません',
    addAddress: '住所を追加',
    useNewAddress: '新しい住所を使う',
    orderSummary: '注文概要',
    itemCount: '商品数',
    subtotal: '商品合計',
    shipping: '送料',
    freeShipping: '送料無料',
    totalDue: 'お支払い金額',
    submitOrder: '注文を確定',
    submitting: '処理中...',
    payTitle: 'QRコードで支払う',
    paySubtitle: 'WeChatまたはAlipayでQRコードをスキャンしてください',
    confirming: '支払い確認中...',
    paySuccess: '支払い完了',
    viewOrders: '注文を見る'
  },

  // 注文
  orderPage: {
    title: '注文履歴',
    empty: '注文はありません',
    goShopping: '買い物に行く',
    orderNo: '注文番号',
    orderTime: '注文日時',
    totalAmount: '注文金額',
    logistics: '配送情報',
    trackingCompany: '配送業者',
    trackingNumber: '追跡番号',
    receiver: '受取人',
    itemCount: '{count}点',
    confirmPay: '支払い確認',
    cancelConfirm: 'この注文をキャンセルしますか？',
    confirmReceive: '商品を受け取りましたか？',
    status: {
      PENDING: '支払待ち',
      PAID: '支払済み',
      SHIPPED: '発送済み',
      RECEIVED: '受取済み',
      CANCELLED: 'キャンセル'
    },
    timeline: {
      created: '注文作成',
      paid: '支払い完了',
      shipped: '発送完了',
      shippedDesc: '荷物は配送中です',
      received: '配達完了'
    },
    pay: '支払う',
    confirm: '受取確認',
    cancel: 'キャンセル'
  },

  // ユーザー
  user: {
    myProfile: 'マイページ',
    myInfo: '個人情報',
    myAddresses: '住所一覧',
    nickname: 'ニックネーム',
    email: 'メールアドレス',
    phone: '電話番号',
    defaultAddress: 'デフォルト住所',
    setDefault: 'デフォルトに設定',
    addAddress: '住所を追加',
    editAddress: '住所を編集',
    deleteAddress: '住所を削除',
    consignee: '宛名',
    addressDetail: '住所詳細'
  },

  // 認証
  auth: {
    loginTitle: 'おかえりなさい',
    loginSubtitle: 'PetJoyアカウントにログイン',
    registerTitle: 'アカウント作成',
    registerSubtitle: 'PetJoyファミリーに参加しよう',
    email: 'メールアドレス',
    password: 'パスワード',
    confirmPassword: 'パスワード確認',
    nickname: 'ニックネーム',
    forgotPassword: 'パスワードを忘れた？',
    noAccount: 'アカウントをお持ちでないですか？',
    hasAccount: 'すでにアカウントをお持ちですか？',
    loginNow: '今すぐログイン',
    registerNow: '今すぐ登録',
    rememberMe: 'ログイン状態を保持',
    quickLogin: 'クイックログイン',
    useTestAccount: 'テストアカウントを使用',
    fillRequired: 'メールとパスワードを入力してください',
    enterNickname: 'ニックネームを入力してください',
    passwordMismatch: 'パスワードが一致しません',
    mustAgree: '利用規約とプライバシーポリシーに同意してください',
    registerSuccess: '登録完了、ログインしてください',
    registerFailed: '登録に失敗しました',
    loginSuccess: 'ログイン成功、おかえりなさい！',
    loginFailed: 'ログインに失敗しました',
    testAccountFilled: 'テストアカウントを入力しました',
    registering: '登録中...',
    loggingIn: 'ログイン中...',
    agreeTerms: '読んで同意しました',
    terms: '利用規約',
    and: 'と',
    privacy: 'プライバシーポリシー'
  },

  // 管理画面
  admin: {
    dashboard: 'ダッシュボード',
    productManagement: '商品管理',
    orderManagement: '注文管理',
    userManagement: 'ユーザー管理',
    statistics: '売上統計',

    stats: {
      totalSales: '総売上',
      totalOrders: '総注文数',
      totalUsers: 'ユーザー数',
      totalProducts: '商品数',
      todaySales: '本日の売上',
      todayOrders: '本日の注文',
      pendingOrders: '未処理注文',
      lowStock: '在庫不足'
    },

    products: {
      title: '商品管理',
      addProduct: '商品を追加',
      editProduct: '商品を編集',
      productName: '商品名',
      category: 'カテゴリー',
      price: '価格',
      originalPrice: '定価',
      stock: '在庫',
      sales: '販売数',
      status: 'ステータス',
      onSale: '販売中',
      offSale: '販売停止',
      mainImage: 'メイン画像',
      images: '商品画像',
      description: '商品説明',
      content: '詳細'
    },

    orders: {
      title: '注文管理',
      orderNo: '注文番号',
      buyer: '購入者',
      amount: '金額',
      status: 'ステータス',
      createTime: '作成日時',
      ship: '発送',
      confirm: '確認',
      enterTrackingNumber: '追跡番号を入力'
    },

    users: {
      title: 'ユーザー管理',
      userId: 'ユーザーID',
      nickname: 'ニックネーム',
      email: 'メール',
      role: '役割',
      roles: {
        CUSTOMER: '一般ユーザー',
        MERCHANT: '販売者',
        ADMIN: '管理者'
      },
      changeRole: '役割を変更'
    }
  },

  // 言語切替
  language: {
    switch: '言語切替',
    zh: '中文',
    en: 'English',
    ja: '日本語'
  }
}
