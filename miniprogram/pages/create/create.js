// pages/create/create.js
// 「拍电影」核心链路：同一个页面、5 个步骤，全部靠 data.step 切换
// step 1=选照片 2=讲故事 3=确认脚本/开拍 4=生成中 5=成片发布
// 依据：《银果微电影平台_功能清单_结稿最终版》+《银果微电影平台-整合终版》视觉稿
// 不连后端、不调 AI，所有数据都是写在本文件里的假数据

Page({
  data: {
    // 当前画面：1~5
    step: 1,
    readOn: false, // 顶部「朗读」示例开关

    // ===== 第 1 步：选照片 =====
    photoList: [],            // 已选照片（假数据）
    showTextInput: false,     // 文字素材输入区
    storyText: '',            // 写好的脚本/日记
    textMat: { status: '未上传', text: '', from: '本人' }, // 文字素材汇总
    textPreview: '',          // 文字素材前 200 字预览
    showMoreWays: false,      // 其他上传方式折叠
    showPrivacy: false,       // 照片怎么用（隐私说明）

    // ===== 第 2 步：讲故事 =====
    questions: ['这个人叫什么名字？', '哪一天让您记一辈子？'],
    recording: false,         // 是否正在按住录音
    recSeconds: 0,            // 假录音秒数
    recText: '按住圆按钮，慢慢说', // 录音区提示语
    transcript: '',           // 语音转成的文字，可以改

    // ===== 第 3 步：确认脚本 / 开拍 =====
    step3Simple: true,        // 默认极简模式
    showOverview: false,      // 分段概况
    openScene: -1,            // 展开完整文字的那一段
    avatar: 0,                // 选中的人物形象方案
    voiceTried: false,        // 是否试听过声音
    movieTitle: '咱家的故事',  // 片名，最多 18 个字
    // 小果分好的三段故事（假数据）
    script: [
      { t: '第 1 幕 · 年轻时候', p: '那时候我在纺织厂上班，天还没亮就出门。', full: '那时候我在纺织厂上班，天还没亮就出门。班车挤满了人，大家一路说笑。那是我最年轻、最有劲儿的几年。' },
      { t: '第 2 幕 · 孩子们小时候', p: '家里穷，但一到过年就特别热闹。', full: '孩子们小时候，家里穷，但一到过年就特别热闹。我蒸馒头，他们围着灶台抢着吃。' },
      { t: '第 3 幕 · 现在的生活', p: '现在我每天去公园走走，日子慢下来了。', full: '现在我每天去公园走走，日子慢下来了。回头看看，一辈子其实很短，也很暖。' }
    ],
    showQuality: false,       // 质量检查清单
    showCollab: false,        // 素材汇总 / 邀请一起拍
    showEditMore: false,      // 想改人物、声音或台词

    // ===== 第 4 步：生成中 =====
    progress: 0,
    genIdx: 0,
    sceneIdx: 0,
    genDesc: '正在分镜脚本 · 第 1 幕',
    genNames: ['分镜脚本', '人物形象', '画面合成', '配音配乐', '成片渲染'],
    sceneNames: ['第 1 幕', '第 2 幕', '第 3 幕'],
    browsed: false,           // 是否点过「先去逛逛」
    showFailTip: false,       // 生成失败提示（示例）

    // ===== 第 5 步：成片发布 =====
    visibleScope: 'all',      // all=所有人 family=仅我的家人
    publishMode: 'free',      // free=免费 paid=付费（规则待确认）
    published: false,
    editingLine: false,       // 改台词（只改文字）
    showPublishMode: false,   // 收费方式折叠
    playing: false,           // 示例播放状态

    // 提示与底部导航
    toastText: '',
    showToast: false,
    activeTab: 1
  },

  onUnload: function () { this.clearTimers(); },
  onHide: function () { this.clearTimers(); },
  onShow: function () {
    // 从后台回来，生成任务接着走
    if (this.data.step === 4) {
      if (this.data.progress >= 100) {
        this.setData({ step: 5 });
      } else if (!this.progressTimer) {
        this.startGenerateTimer();
      }
    }
  },

  clearTimers: function () {
    if (this.progressTimer) { clearInterval(this.progressTimer); this.progressTimer = null; }
    if (this.doneTimer) { clearTimeout(this.doneTimer); this.doneTimer = null; }
    if (this.recordTimer) { clearInterval(this.recordTimer); this.recordTimer = null; }
    if (this.toastTimer) { clearTimeout(this.toastTimer); this.toastTimer = null; }
  },

  showTip: function (text) {
    var that = this;
    this.setData({ toastText: text, showToast: true });
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(function () { that.setData({ showToast: false }); }, 2400);
  },

  // 弹窗内部点击不关闭（阻止冒泡）
  noop: function () {},

  toggleRead: function () {
    var on = !this.data.readOn;
    this.setData({ readOn: on });
    this.showTip(on ? '朗读已打开（示例）' : '朗读已关闭（示例）');
  },

  // 点进度圆点，只能回到已经走过的 1~3 步
  onStepTap: function (e) {
    var target = Number(e.currentTarget.dataset.step);
    if (target <= this.data.step && target <= 3) this.setData({ step: target });
  },

  // ================= 第 1 步：选照片 =================
  addFakePhoto: function () {
    var n = this.data.photoList.length + 1;
    var photo = { id: Date.now() + n, name: '老照片' + n + '.jpg' };
    this.setData({ photoList: this.data.photoList.concat([photo]) });
    this.showTip('已添加：' + photo.name);
  },
  takePhoto: function () { this.addFakePhoto(); this.showTip('现场拍好一张（示例）'); },
  removePhoto: function (e) {
    var id = Number(e.currentTarget.dataset.id);
    this.setData({ photoList: this.data.photoList.filter(function (p) { return p.id !== id; }) });
  },
  toggleTextInput: function () { this.setData({ showTextInput: !this.data.showTextInput }); },
  onStoryInput: function (e) { this.setData({ storyText: e.detail.value }); },

  // 上传脚本/日记（假数据）：先看前 200 字
  uploadTextFile: function () {
    var text = this.data.storyText || '这是我写的一篇小日记：记得小时候，一到过年家里就特别热闹，母亲在灶台前蒸馒头，我们在院子里放鞭炮。';
    this.setData({
      textMat: { status: '已提交', text: text, from: '本人' },
      textPreview: text.length > 200 ? text.slice(0, 200) + '…' : text,
      showTextInput: false
    });
    this.showTip('文字素材已上传（示例）');
  },

  toggleMoreWays: function () { this.setData({ showMoreWays: !this.data.showMoreWays }); },
  chooseWay: function (e) {
    var way = e.currentTarget.dataset.way;
    if (way === 'sample') { this.addFakePhoto(); this.showTip('示例照片已放入（假数据）'); }
    else if (way === 'family') { this.showTip('已通知家人帮忙传（示例，需负责人接入授权）'); }
    else { this.setData({ showPrivacy: true }); }
  },
  closePrivacy: function () { this.setData({ showPrivacy: false }); },

  // 下一步：没照片就自动放一张示例，保证链路能走通
  nextFromUpload: function () {
    if (this.data.photoList.length === 0) {
      this.addFakePhoto();
      this.showTip('已为您放好一张示例照片');
    }
    this.setData({ step: 2 });
  },

  // ================= 第 2 步：讲故事 =================
  // 按住大圆按钮说话（假录音），松手变成文字
  startRecord: function () {
    if (this.data.recording) return;
    var that = this;
    this.setData({ recording: true, recSeconds: 0, recText: '正在录音 · 00:00' });
    this.recordTimer = setInterval(function () {
      var sec = that.data.recSeconds + 1;
      var ss = sec < 10 ? '0' + sec : String(sec);
      that.setData({ recSeconds: sec, recText: '正在录音 · 00:' + ss });
    }, 1000);
  },
  endRecord: function () {
    if (!this.data.recording) return;
    if (this.recordTimer) { clearInterval(this.recordTimer); this.recordTimer = null; }
    var sec = this.data.recSeconds;
    var added = sec > 0 ? '我叫张桂芬，最忘不了孩子们小时候，一到过年家里特别热闹。' : '';
    this.setData({
      recording: false,
      recText: sec > 0 ? '说完松手，小果帮您变成文字' : '还没录到声音，再按一次试试',
      transcript: this.data.transcript + added
    });
    this.showTip(sec > 0 ? '已转成文字，点一下就能改' : '还没录到声音，再按一次试试');
  },
  onTranscriptInput: function (e) { this.setData({ transcript: e.detail.value }); },
  saveDraft: function () { this.showTip('草稿已保存，回来接着讲（示例）'); },

  nextFromStory: function () {
    var text = this.data.transcript || this.data.storyText;
    if (!text) {
      text = '我叫张桂芬，一辈子最忘不了孩子们小时候，一到过年家里特别热闹。';
      this.setData({ transcript: text });
      this.showTip('先用一段示例故事演示');
    }
    this.setData({ step: 3 });
  },

  // ================= 第 3 步：确认脚本 / 开拍 =================
  toggleStep3Mode: function () { this.setData({ step3Simple: !this.data.step3Simple }); },
  toggleOverview: function () { this.setData({ showOverview: !this.data.showOverview }); },
  toggleScene: function (e) {
    var i = Number(e.currentTarget.dataset.i);
    this.setData({ openScene: this.data.openScene === i ? -1 : i });
  },
  saveScene: function () { this.showTip('这一段已保存（示例）'); },
  chooseAvatar: function (e) { this.setData({ avatar: Number(e.currentTarget.dataset.i) }); },
  tryVoice: function () { this.setData({ voiceTried: true }); this.showTip('正在试听声音（示例）'); },
  redoVoice: function () { this.setData({ step: 2 }); this.showTip('回到第 2 步，按住圆按钮重新说一段'); },
  toggleQuality: function () { this.setData({ showQuality: !this.data.showQuality }); },
  toggleCollab: function () { this.setData({ showCollab: !this.data.showCollab }); },
  toggleEditMore: function () { this.setData({ showEditMore: !this.data.showEditMore }); },
  onTitleInput: function (e) { this.setData({ movieTitle: e.detail.value }); },
  backToStory: function () { this.setData({ step: 2 }); },
  toggleEditLineFromStep3: function () { this.showTip('成片做好后，点「改台词」就能只改文字（示例）'); },

  // 开始生成：假进度，分镜→形象→画面→配音→成片
  startGenerate: function () {
    this.setData({
      step: 4, progress: 0, genIdx: 0, sceneIdx: 0,
      genDesc: '正在分镜脚本 · 第 1 幕', browsed: false, showFailTip: false
    });
    this.startGenerateTimer();
  },
  startGenerateTimer: function () {
    var that = this;
    if (this.progressTimer) clearInterval(this.progressTimer);
    this.progressTimer = setInterval(function () {
      var next = that.data.progress + 4;
      if (next >= 100) {
        next = 100;
        clearInterval(that.progressTimer);
        that.progressTimer = null;
        that.setData({ progress: 100 });
        that.doneTimer = setTimeout(function () { that.setData({ step: 5 }); }, 700);
      } else {
        var gi = Math.min(4, Math.floor(next / 20));
        var si = Math.min(2, Math.floor(next / 34));
        that.setData({
          progress: next,
          genIdx: gi,
          sceneIdx: si,
          genDesc: '正在' + that.data.genNames[gi] + ' · 第 ' + (si + 1) + ' 幕'
        });
      }
    }, 220);
  },

  // ================= 第 4 步：生成中 =================
  goBrowse: function () { this.setData({ browsed: true }); this.showTip('可以先去逛逛，做好会提醒您（示例）'); },
  stayHere: function () { this.showTip('好，小果继续做，不用一直盯着～'); },
  showFailDemo: function () { this.setData({ showFailTip: true }); },
  closeFail: function () { this.setData({ showFailTip: false }); },
  retryGenerate: function () {
    this.setData({ showFailTip: false, progress: 0, genIdx: 0, sceneIdx: 0, genDesc: '正在分镜脚本 · 第 1 幕' });
    this.startGenerateTimer();
    this.showTip('已重试，照片和故事都还在，不用重新传');
  },

  // ================= 第 5 步：成片发布 =================
  setScope: function (e) {
    var scope = e.currentTarget.dataset.scope;
    this.setData({ visibleScope: scope });
    this.showTip(scope === 'family' ? '选了「仅我的家人」，外面的人看不到' : '选了「所有人」，大家都能看');
  },
  togglePublishMode: function () { this.setData({ showPublishMode: !this.data.showPublishMode }); },
  setPublishMode: function (e) { this.setData({ publishMode: e.currentTarget.dataset.mode }); },
  publish: function () {
    this.setData({ published: true });
    this.showTip('已发布到银果剧场（示例）');
  },
  toggleEditLine: function () { this.setData({ editingLine: !this.data.editingLine }); },
  onLineInput: function (e) {
    var i = Number(e.currentTarget.dataset.i);
    var key = 'script[' + i + '].p';
    var patch = {};
    patch[key] = e.detail.value;
    this.setData(patch);
  },
  saveLine: function () {
    this.setData({ editingLine: false });
    this.showTip('台词已保存，正式版会按新台词重新生成（示例）');
  },
  togglePlay: function () {
    var playing = !this.data.playing;
    this.setData({ playing: playing });
    this.showTip(playing ? '示例视频播放中（假数据）' : '已暂停');
  },
  listen: function () { this.showTip('先收听一下（示例，按分段播放）'); },
  download: function () { this.showTip('已存到手机相册（示例）'); },
  share: function () { this.showTip('分享卡片已生成（示例）'); },
  restart: function () {
    this.clearTimers();
    this.setData({
      step: 1, photoList: [], showTextInput: false, storyText: '',
      textMat: { status: '未上传', text: '', from: '本人' }, textPreview: '', showMoreWays: false, showPrivacy: false,
      recording: false, recSeconds: 0, recText: '按住圆按钮，慢慢说', transcript: '',
      step3Simple: true, showOverview: false, openScene: -1, avatar: 0, voiceTried: false,
      movieTitle: '咱家的故事', showQuality: false, showCollab: false, showEditMore: false,
      progress: 0, genIdx: 0, sceneIdx: 0, browsed: false, showFailTip: false,
      visibleScope: 'all', publishMode: 'free', published: false, editingLine: false, showPublishMode: false, playing: false
    });
  },

  // 悬浮「问小果」与底部导航：其他入口由负责人维护，本页只做提示
  askGuo: function () {
    if (this.data.step === 1) this.setData({ step: 2 });
    else if (this.data.step === 2) this.showTip('小果就在这儿，按住圆按钮慢慢说～');
    else if (this.data.step >= 4) this.showTip('电影正在处理中，做好会通知您～');
    else this.showTip('有问题就点「问小果」，我会一直念给您听');
  },
  tabTap: function (e) {
    var tab = Number(e.currentTarget.dataset.tab);
    if (tab === this.data.activeTab) { this.showTip('您正在拍电影哦～'); return; }
    this.showTip('该入口由负责人维护，本页只做拍电影');
  }
});
