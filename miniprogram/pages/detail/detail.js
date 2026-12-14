const { notes } = require('../../data/notes');

Page({
    data: {
        viewState: 'loading',
        title: '',
        tag: '',
        createdAt: '',
        content: [],
        liked: false,
    },

    // onLoad 是页面打开时自动执行的函数。
    // options 里就是列表页跳过来时拼在网址后面的参数，这里拿到了 id。
    onLoad(options) {
        this.loadDetail(options.id);
    },

    loadDetail(id) {
        // 在假数据里按 id 找对应的那一条。
        // 以后接了后端，这里换成「请求详情接口」，其余代码不用改。
        const item = notes.find(note => note.id === String(id));

        if (!item) {
            this.setData({ viewState: 'error' });
            return;
        }

        this.setData({
            viewState: 'ready',
            title: item.title,
            tag: item.tag,
            createdAt: item.createdAt,
            content: item.content,
        });

        // 把手机顶部导航栏的标题也改成这篇的标题
        wx.setNavigationBarTitle({ title: item.title });
    },

    // 收藏按钮：只是切换页面上的一个开关，退出重进就没了。
    // 想让它真的记住，就要存本地（wx.setStorageSync）或者接后端。
    handleToggleLike() {
        this.setData({ liked: !this.data.liked });
        wx.showToast({
            title: this.data.liked ? '已收藏' : '已取消收藏',
            icon: 'none',
        });
    },

    // 返回上一页（也就是列表页）
    handleBack() {
        wx.navigateBack({
            fail: () => {
                // 万一没有上一页（比如直接打开这个页面），就跳回首页
                wx.reLaunch({ url: '/pages/index/index' });
            },
        });
    },
});
