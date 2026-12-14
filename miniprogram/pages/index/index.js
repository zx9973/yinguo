// ============================================================
// 成员 A · 银果剧场（首页）
// 本模块包含三个画面：剧场首页 / 全部影片排行榜 / 搜电影
// 三个画面是同一个页面的不同状态，用 data.curView 切换，不拆成多个页面文件夹。
// 说明：按团队零交叉分工，收藏页归成员 C（作品页），本页的收藏按钮只做跳转。
// 数据均为示例假数据，写在 data 里，不接后端、不真的调 AI。
// ============================================================

Page({
  data: {
    curView: 'home', // home 剧场首页 / rank 全部影片 / search 搜电影
    title: '银果剧场',

    // 常用工具快捷入口（家族/健康归 D，课堂/戏曲归 E，这里只放入口按钮）
    quickTools: [
      { key: 'family', label: '我的家族', icon: '👨‍👩‍👧' },
      { key: 'class', label: '银果课堂', icon: '📖' },
      { key: 'health', label: '健康提醒', icon: '⏰' },
      { key: 'radio', label: '戏曲收音机', icon: '📻' },
    ],

    // 首页题材分类
    homeCats: ['全部', '怀旧往事', '家风传承', '老手艺', '戏曲票友'],
    homeCat: '全部',

    // 排行榜热度档
    rankBands: ['全部', '10万+', '5万~10万', '5万以下'],
    rankLabels: { '全部': '全部故事', '10万+': '大家最爱看', '5万~10万': '挺多人看过', '5万以下': '也有好故事' },
    rankBand: '全部',

    // 影片假数据（views 单位：万次，用于排序与分档；showViews 用于展示）
    movies: [
      { id: 'm1', title: '我在北大荒的第一个冬天', author: '张桂芬 · 68岁', views: 12.6, tag: '付费 3 银果', cat: '怀旧往事', cover: 'linear-gradient(135deg,#8FA9C4,#54708F)' },
      { id: 'm2', title: '娘的缝纫机，踩了四十年', author: '李秀兰 · 71岁', views: 8.2, tag: '免费观看', cat: '家风传承', cover: 'linear-gradient(135deg,#E8B27C,#C97E3E)' },
      { id: 'm3', title: '一把唢呐，吹了六十年', author: '王德福 · 74岁', views: 5.4, tag: '免费观看', cat: '戏曲票友', cover: 'linear-gradient(135deg,#D9A44E,#A6691F)' },
      { id: 'm4', title: '我给孙子讲那年的事', author: '陈国强 · 66岁', views: 3.1, tag: '付费 2 银果', cat: '家风传承', cover: 'linear-gradient(135deg,#A8C08A,#6E9147)' },
      { id: 'm5', title: '老木匠的最后一件家具', author: '周师傅 · 72岁', views: 6.8, tag: '免费观看', cat: '老手艺', cover: 'linear-gradient(135deg,#C79C78,#8B5E3C)' },
      { id: 'm6', title: '戏台上的一辈子', author: '赵桂英 · 70岁', views: 11.3, tag: '付费 2 银果', cat: '戏曲票友', cover: 'linear-gradient(135deg,#D47575,#A83B3B)' },
    ],

    // 当前展示的影片列表
    homeList: [],
    rankList: [],
    searchList: [],

    // 搜索关键词
    keyword: '',

    // 提示条（收藏等按钮跳转用，2 秒后自动消失）
    toast: '',
  },

  onLoad() {
    this.refreshHomeList();
    this.refreshRankList();
    this.setData({ searchList: this.data.movies });
  },

  // ---------- 视图切换 ----------
  switchView(e) {
    const view = e.currentTarget.dataset.view;
    this.setData({ curView: view });
    wx.pageScrollTo({ scrollTop: 0, duration: 0 });
  },

  // ---------- 首页：题材筛选 ----------
  chooseHomeCat(e) {
    this.setData({ homeCat: e.currentTarget.dataset.cat }, () => this.refreshHomeList());
  },
  refreshHomeList() {
    const { movies, homeCat } = this.data;
    const list = homeCat === '全部' ? movies : movies.filter(m => m.cat === homeCat);
    this.setData({ homeList: list });
  },

  // ---------- 排行榜：热度档筛选 + 按观看数降序 ----------
  chooseRankBand(e) {
    this.setData({ rankBand: e.currentTarget.dataset.cat }, () => this.refreshRankList());
  },
  refreshRankList() {
    const { movies, rankBand } = this.data;
    const inBand = (v) => {
      if (rankBand === '全部') return true;
      if (rankBand === '10万+') return v >= 10;
      if (rankBand === '5万~10万') return v >= 5 && v < 10;
      return v < 5; // 5万以下
    };
    const list = movies.filter(m => inBand(m.views)).sort((a, b) => b.views - a.views);
    this.setData({ rankList: list });
  },

  // ---------- 搜电影：输入即筛选 ----------
  onSearchInput(e) {
    const keyword = e.detail.value.trim();
    const list = keyword
      ? this.data.movies.filter(m => m.title.indexOf(keyword) >= 0 || m.author.indexOf(keyword) >= 0)
      : this.data.movies;
    this.setData({ keyword, searchList: list });
  },
  clearSearch() {
    this.setData({ keyword: '', searchList: this.data.movies });
  },

  // ---------- 点影片卡片（示例：弹提示，负责人集成后可对接详情） ----------
  tapMovie(e) {
    const id = e.currentTarget.dataset.id;
    const movie = this.data.movies.find(m => m.id === id);
    if (movie) this.showToast('即将播放《' + movie.title + '》（示例）');
  },

  // ---------- 收藏按钮：只做跳转提示，收藏页归成员 C，本模块不实现 ----------
  tapFavorite() {
    this.showToast('收藏请到「作品」页查看（成员 C 负责）');
  },

  // ---------- 常用工具入口：只做提示，落地页归 D / E ----------
  tapQuick(e) {
    const label = e.currentTarget.dataset.label;
    this.showToast('「' + label + '」页面由其他成员负责，集成后可用');
  },

  // ---------- 通用提示条 ----------
  showToast(msg) {
    this.setData({ toast: msg });
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.setData({ toast: '' }), 2000);
  },
});
