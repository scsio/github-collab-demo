import { useMemo, useState } from 'react'
import './App.css'

const features = [
  { id: 'overview', label: '协作地图', icon: '⌂', group: '开始' },
  { id: 'repository', label: '仓库', icon: '▤', group: '代码' },
  { id: 'branch', label: '分支', icon: '⑂', group: '代码' },
  { id: 'commit', label: '提交', icon: '◉', group: '代码' },
  { id: 'issue', label: 'Issue', icon: '#', group: '协作' },
  { id: 'pull-request', label: 'Pull request', icon: '⇄', group: '协作' },
  { id: 'review', label: '代码审查', icon: '✓', group: '协作' },
  { id: 'actions', label: 'Actions', icon: '◷', group: '交付' },
  { id: 'release', label: 'Release', icon: '◇', group: '交付' },
]

const storySteps = [
  { id: 'branch', feature: 'branch', title: '创建分支', done: (state) => state.branchCreated },
  { id: 'commit', feature: 'commit', title: '提交改动', done: (state) => state.commitCreated },
  { id: 'issue', feature: 'issue', title: '记录一个 Issue', done: (state) => state.issues.length > 0 },
  { id: 'pull-request', feature: 'pull-request', title: '发起 Pull request', done: (state) => state.pullRequestCreated },
  { id: 'review', feature: 'review', title: '完成代码审查', done: (state) => state.reviewApproved },
  { id: 'actions', feature: 'actions', title: '运行自动检查', done: (state) => state.checksPassed },
  { id: 'merge', feature: 'pull-request', title: '合并改动', done: (state) => state.merged },
  { id: 'release', feature: 'release', title: '发布版本', done: (state) => state.releasePublished },
]

const initialState = {
  branchCreated: false,
  commitCreated: false,
  commitMessage: 'feat: add a friendly welcome',
  issues: [],
  pullRequestCreated: false,
  reviewApproved: false,
  checksPassed: false,
  merged: false,
  releasePublished: false,
  starred: false,
  cloneCopied: false,
  issueTitle: 'Add a welcome message',
  notice: '',
}

const details = {
  overview: {
    eyebrow: 'INTERACTIVE TOUR',
    title: '从代码到发布，一次走完 GitHub 协作',
    description: '这是一个安全的模拟仓库。跟着故事一步步操作，或从左侧目录自由探索每个功能。',
    concept: 'GitHub 把代码、协作和自动化放在同一个项目空间里。这里所有操作都是本地模拟，不会连接或修改真实仓库。',
  },
  repository: {
    eyebrow: '01 / 项目空间',
    title: '仓库 Repository',
    description: '仓库是项目的家：代码文件、修改历史、任务讨论和发布版本都集中在这里。',
    concept: '公开仓库通常对所有人可见；私有仓库只对获准的协作者开放。这里的仓库仅供演示。',
  },
  branch: {
    eyebrow: '02 / 安全地并行工作',
    title: '分支 Branch',
    description: '分支让你在不影响主线的情况下尝试改动。准备好后，再通过 Pull request 把改动交回来。',
    concept: 'main 通常是稳定主线；功能分支可以独立开发和审查。',
  },
  commit: {
    eyebrow: '03 / 留下修改记录',
    title: '提交 Commit',
    description: '提交会把一组改动保存成历史记录，并附上简短说明，方便团队理解改了什么。',
    concept: '清楚、简短的提交说明能让项目历史更容易阅读。',
  },
  issue: {
    eyebrow: '04 / 讨论待办事项',
    title: 'Issue',
    description: 'Issue 用来记录问题、想法或待办事项。团队可以在里面讨论、分配负责人并跟踪进度。',
    concept: 'Issue 是“要做什么”的协作空间；代码改动通常通过 Pull request 提交。',
  },
  'pull-request': {
    eyebrow: '05 / 提出改动',
    title: 'Pull request',
    description: 'Pull request（PR）把分支上的改动带到主线，供团队查看、讨论、检查和合并。',
    concept: 'PR 是代码审查和自动检查汇合的地方。一个 PR 可以关联并关闭相关 Issue。',
  },
  review: {
    eyebrow: '06 / 团队审查',
    title: 'Code review',
    description: '审查者可以查看改动、留下评论，并在确认后批准合并。',
    concept: '审查能及早发现问题，也能让团队共享代码背景和设计思路。',
  },
  actions: {
    eyebrow: '07 / 自动化检查',
    title: 'GitHub Actions',
    description: 'Actions 可以在代码提交、PR 更新等事件发生时自动运行测试、构建或部署任务。',
    concept: 'Workflow 定义自动化流程；Job 包含一组步骤。这里用模拟结果展示一个简单 CI 检查。',
  },
  release: {
    eyebrow: '08 / 分享一个版本',
    title: 'Release',
    description: 'Release 把一个稳定版本整理出来，方便用户查看更新说明和获取项目成果。',
    concept: 'Release 通常基于 Git tag 标记版本，例如 v1.0.0。',
  },
}

function App() {
  const [activeFeature, setActiveFeature] = useState('overview')
  const [state, setState] = useState(initialState)
  const [search, setSearch] = useState('')

  const doneCount = storySteps.filter((step) => step.done(state)).length
  const nextStep = storySteps.find((step) => !step.done(state))
  const visibleFeatures = useMemo(
    () => features.filter((feature) => feature.label.toLowerCase().includes(search.toLowerCase())),
    [search],
  )

  function update(patch) {
    setState((current) => ({ ...current, ...patch }))
  }

  function notify(message) {
    update({ notice: message })
    window.setTimeout(() => {
      setState((current) => current.notice === message ? { ...current, notice: '' } : current)
    }, 2400)
  }

  function createIssue() {
    const title = state.issueTitle.trim()
    if (!title) return
    update({
      issues: [...state.issues, { number: state.issues.length + 1, title, open: true }],
      issueTitle: '',
    })
    notify('Issue 已创建。团队现在可以在这里讨论和跟踪它。')
  }

  async function copyCloneUrl() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard API is unavailable')
      await navigator.clipboard.writeText('https://github.com/octo-demo/hello-github.git')
      update({ cloneCopied: true })
      notify('演示地址已复制。')
    } catch (error) {
      console.error('Could not copy the repository URL:', error)
      notify('无法自动复制，请选中并手动复制仓库地址。')
    }
  }

  function resetDemo() {
    setState(initialState)
    setActiveFeature('overview')
    setSearch('')
  }

  function renderFeature() {
    switch (activeFeature) {
      case 'repository':
        return (
          <div className="content-grid">
            <section className="panel repo-panel">
              <div className="panel-heading">
                <div>
                  <p className="eyebrow">ABOUT THIS REPOSITORY</p>
                  <h2>一个适合练习协作的小项目</h2>
                </div>
                <button className={`button ${state.starred ? 'button-starred' : 'button-light'}`} onClick={() => update({ starred: !state.starred })}>
                  {state.starred ? '★ 已收藏' : '☆ 收藏'}
                </button>
              </div>
              <p className="muted">练习用的欢迎页项目。你可以从分支开始，完成一次代码协作流程。</p>
              <div className="repo-stats">
                <span>◉ {state.starred ? 13 : 12} stars</span>
                <span>⑂ {state.branchCreated ? 2 : 1} branches</span>
                <span># {state.issues.length} issues</span>
                <span>⇄ {state.pullRequestCreated ? 1 : 0} pull requests</span>
              </div>
              <div className="file-list">
                <div><span className="file-icon">▸</span><strong>src</strong><span>Update welcome page</span><small>2 days ago</small></div>
                <div><span className="file-icon">▧</span><strong>README.md</strong><span>Add project guide</span><small>2 days ago</small></div>
                <div><span className="file-icon">▧</span><strong>package.json</strong><span>Initial commit</span><small>3 days ago</small></div>
              </div>
              <div className="clone-box">
                <code>https://github.com/octo-demo/hello-github.git</code>
                <button className="button button-light" onClick={copyCloneUrl}>{state.cloneCopied ? '已复制' : '复制地址'}</button>
              </div>
            </section>
            <aside className="tip-card"><span className="tip-icon">✦</span><h3>小知识</h3><p>README 通常是项目的首页说明。仓库还可以设置协作者、标签、讨论区和项目看板。</p></aside>
          </div>
        )
      case 'branch':
        return (
          <div className="content-grid">
            <section className="panel">
              <p className="eyebrow">BRANCHES</p>
              <h2>选择一条工作线</h2>
              <div className="branch-row"><span className="branch-icon">⑂</span><div><strong>main</strong><small>默认分支 · 稳定主线</small></div><span className="status-pill">当前</span></div>
              {state.branchCreated && <div className="branch-row branch-new"><span className="branch-icon">⑂</span><div><strong>feature/welcome-message</strong><small>刚刚创建 · 从 main 分出</small></div><span className="status-pill status-green">你的分支</span></div>}
              <button className="button button-primary" disabled={state.branchCreated} onClick={() => {
                update({ branchCreated: true })
                notify('分支 feature/welcome-message 已创建。')
              }}>{state.branchCreated ? '✓ 分支已创建' : '+ 创建功能分支'}</button>
            </section>
            <aside className="tip-card"><span className="tip-icon">⑂</span><h3>为什么要用分支？</h3><p>你可以在自己的分支上尝试改动，不会打扰 main。准备好后，再发起 PR 请求团队审查。</p></aside>
          </div>
        )
      case 'commit':
        return (
          <div className="content-grid">
            <section className="panel">
              <p className="eyebrow">COMMIT CHANGES</p>
              <h2>保存一次改动</h2>
              <div className="commit-preview"><span className="avatar avatar-purple">你</span><div><strong>你</strong><p>更新了 <code>src/welcome.js</code></p></div></div>
              <label className="field-label" htmlFor="commit-message">提交说明</label>
              <input id="commit-message" className="text-input" value={state.commitMessage} disabled={state.commitCreated} onChange={(event) => update({ commitMessage: event.target.value })} />
              <button className="button button-primary" disabled={!state.branchCreated || state.commitCreated || !state.commitMessage.trim()} onClick={() => {
                update({ commitCreated: true })
                notify('提交已保存到 feature/welcome-message。')
              }}>{state.commitCreated ? '✓ 已提交到功能分支' : '提交到功能分支'}</button>
              {!state.branchCreated && <p className="inline-hint">先创建功能分支，再保存改动。</p>}
              {state.commitCreated && <div className="success-note">提交 <code>a1b2c3d</code> 已记录。每次提交都会成为项目历史的一部分。</div>}
            </section>
            <aside className="tip-card"><span className="tip-icon">◉</span><h3>好提交的习惯</h3><p>一次提交尽量只做一件事，并用动词开头写清楚改了什么。</p></aside>
          </div>
        )
      case 'issue':
        return (
          <div className="content-grid">
            <section className="panel">
              <div className="panel-heading"><div><p className="eyebrow">ISSUES</p><h2>把想法变成可跟踪的任务</h2></div><span className="count-badge">{state.issues.length} open</span></div>
              {state.issues.length > 0 ? <div className="issue-list">{state.issues.map((issue) => <div className="issue-row" key={issue.number}><span className="issue-dot">●</span><div><strong>{issue.title}</strong><small>#{issue.number} · 刚刚创建 · open</small></div><span className="label-chip">enhancement</span></div>)}</div> : <div className="empty-state"><span>◎</span><strong>目前还没有 Issue</strong><p>试着创建一个任务，体验团队如何记录待办事项。</p></div>}
              <label className="field-label" htmlFor="issue-title">新 Issue 标题</label>
              <div className="input-row"><input id="issue-title" className="text-input" value={state.issueTitle} placeholder="例如：改进欢迎页面" onChange={(event) => update({ issueTitle: event.target.value })} onKeyDown={(event) => event.key === 'Enter' && createIssue()} /><button className="button button-primary" disabled={!state.issueTitle.trim()} onClick={createIssue}>创建 Issue</button></div>
            </section>
            <aside className="tip-card"><span className="tip-icon">#</span><h3>Issue 可以做什么？</h3><p>报告 bug、提出功能想法、分配负责人，或和团队讨论实施方案。创建后可以在 PR 中关联它。</p></aside>
          </div>
        )
      case 'pull-request':
        return (
          <div className="content-grid">
            <section className="panel">
              <p className="eyebrow">PULL REQUESTS</p>
              <h2>{state.pullRequestCreated ? '欢迎页面更新' : '把改动交给团队审查'}</h2>
              {state.pullRequestCreated ? (
                <>
                  <div className={`pr-status ${state.merged ? 'pr-merged' : ''}`}><span>{state.merged ? '↗' : '⇄'}</span><div><strong>{state.merged ? '已合并' : 'Open'}</strong><small>#{1} · feature/welcome-message → main</small></div></div>
                  <p className="muted pr-description">新增一条友好的欢迎信息。请检查改动并确认自动检查通过。</p>
                  <div className="pr-checklist"><span className={state.reviewApproved ? 'check-done' : ''}>{state.reviewApproved ? '✓' : '○'} 代码审查</span><span className={state.checksPassed ? 'check-done' : ''}>{state.checksPassed ? '✓' : '○'} 自动检查</span><span className={state.merged ? 'check-done' : ''}>{state.merged ? '✓' : '○'} 合并到 main</span></div>
                  <button className="button button-primary" disabled={!state.reviewApproved || !state.checksPassed || state.merged} onClick={() => {
                    update({ merged: true })
                    notify('Pull request 已合并到 main。')
                  }}>{state.merged ? '✓ 已合并' : '合并 Pull request'}</button>
                  {!state.reviewApproved && <p className="inline-hint">需要先通过代码审查和自动检查，才能合并。</p>}
                </>
              ) : (
                <>
                  <div className="compare-box"><span>base: <strong>main</strong></span><b>←</b><span>compare: <strong>{state.branchCreated ? 'feature/welcome-message' : '先创建功能分支'}</strong></span></div>
                  <p className="muted">PR 会展示两个分支之间的改动，让团队可以逐行讨论后再合并。</p>
                  <button className="button button-primary" disabled={!state.branchCreated || !state.commitCreated} onClick={() => {
                    update({ pullRequestCreated: true })
                    notify('Pull request 已创建，可以开始审查。')
                  }}>创建 Pull request</button>
                  {!state.commitCreated && <p className="inline-hint">先创建分支并提交改动，然后就可以发起 PR。</p>}
                </>
              )}
            </section>
            <aside className="tip-card"><span className="tip-icon">⇄</span><h3>先讨论，再合并</h3><p>PR 让团队在代码进入主线之前一起检查改动。可以关联 Issue，让任务与实现保持连结。</p></aside>
          </div>
        )
      case 'review':
        return (
          <div className="content-grid">
            <section className="panel">
              <p className="eyebrow">REVIEW CHANGES</p><h2>看看这次改了什么</h2>
              <div className="diff-toolbar"><span>src/welcome.js</span><span>+2 <i>−0</i></span></div>
              <pre className="diff"><span> 1  function welcome(name) {'{'}</span>{'\n'}<span className="diff-add">+ 2    return `你好，{'${name}'}！欢迎加入项目。`</span>{'\n'}<span className="diff-add">+ 3  {'}'}</span></pre>
              <div className="review-comment"><span className="avatar avatar-orange">林</span><div><strong>林同学 <small>· 刚刚</small></strong><p>欢迎信息清晰友好，可以合并。</p></div></div>
              {!state.pullRequestCreated && <p className="inline-hint">先发起 Pull request，审查者才能查看改动。</p>}
              <button className="button button-primary" disabled={!state.pullRequestCreated || state.reviewApproved} onClick={() => {
                update({ reviewApproved: true })
                notify('审查已批准。接下来运行自动检查。')
              }}>{state.reviewApproved ? '✓ 已批准' : '批准审查'}</button>
            </section>
            <aside className="tip-card"><span className="tip-icon">✓</span><h3>建设性的审查</h3><p>聚焦代码本身，指出具体问题并说明原因。通过审查后，PR 就可以进入合并流程。</p></aside>
          </div>
        )
      case 'actions':
        return (
          <div className="content-grid">
            <section className="panel">
              <div className="panel-heading"><div><p className="eyebrow">ACTIONS / WORKFLOWS</p><h2>CI · 自动检查</h2></div><span className={`run-badge ${state.checksPassed ? 'run-passed' : ''}`}>{state.checksPassed ? '✓ 成功' : '待运行'}</span></div>
              <p className="muted">当 Pull request 更新时，自动运行一组检查。</p>
              <div className="workflow-card"><div className="workflow-title"><span className="workflow-icon">◷</span><div><strong>检查并构建</strong><small>触发条件：Pull request 更新</small></div></div><div className="job-row"><span className={state.checksPassed ? 'job-success' : ''}>{state.checksPassed ? '✓' : '○'}</span><strong>test</strong><small>{state.checksPassed ? '测试通过 · 12s' : '等待运行'}</small></div><div className="job-row"><span className={state.checksPassed ? 'job-success' : ''}>{state.checksPassed ? '✓' : '○'}</span><strong>build</strong><small>{state.checksPassed ? '构建成功 · 8s' : '等待运行'}</small></div></div>
              {!state.pullRequestCreated && <p className="inline-hint">先创建 Pull request，才能触发这个工作流。</p>}
              <button className="button button-primary" disabled={!state.pullRequestCreated || state.checksPassed} onClick={() => {
                update({ checksPassed: true })
                notify('所有自动检查都通过了。')
              }}>{state.checksPassed ? '✓ 所有检查通过' : '运行自动检查'}</button>
            </section>
            <aside className="tip-card"><span className="tip-icon">◷</span><h3>为什么自动化？</h3><p>自动测试能在合并前快速发现问题。真实项目可以添加测试、代码检查、构建和部署等步骤。</p></aside>
          </div>
        )
      case 'release':
        return (
          <div className="content-grid">
            <section className="panel release-panel">
              <p className="eyebrow">RELEASES</p><h2>{state.releasePublished ? 'v1.0.0 · 初次发布' : '准备发布第一个版本'}</h2>
              {state.releasePublished ? <div className="release-success"><span>◇</span><div><strong>v1.0.0</strong><p>欢迎页面更新 · 刚刚发布</p><small>这个版本包含已合并的欢迎信息改动。</small></div><span className="latest-badge">Latest</span></div> : <><p className="muted">版本发布会把稳定成果和更新说明打包，方便使用者了解项目变化。</p><div className="release-draft"><span>Tag version</span><strong>v1.0.0</strong><small>将创建一个新的版本标签</small></div><button className="button button-primary" disabled={!state.merged} onClick={() => {
                update({ releasePublished: true })
                notify('v1.0.0 已发布，协作之旅完成！')
              }}>发布 v1.0.0</button>{!state.merged && <p className="inline-hint">先完成审查、自动检查并合并改动，再发布版本。</p>}</>}
            </section>
            <aside className="tip-card"><span className="tip-icon">◇</span><h3>Release 与 Tag</h3><p>Tag 是代码历史中的版本标记。Release 会在 Tag 的基础上补充可读的更新说明和下载资源。</p></aside>
          </div>
        )
      default:
        return <Overview state={state} doneCount={doneCount} nextStep={nextStep} onNavigate={setActiveFeature} onReset={resetDemo} />
    }
  }

  const current = details[activeFeature] || details.overview
  const groupedFeatures = [...new Set(visibleFeatures.map((feature) => feature.group))]

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="github-mark" aria-label="返回协作地图" onClick={() => setActiveFeature('overview')}>●</button>
        <span className="topbar-title">GitHub <b>协作体验馆</b></span>
        <label className="search-box"><span>⌕</span><input aria-label="搜索功能" placeholder="搜索功能..." value={search} onChange={(event) => setSearch(event.target.value)} /><kbd>/</kbd></label>
        <span className="topbar-note">学习模式</span>
        <span className="avatar avatar-purple user-avatar">你</span>
      </header>

      <div className="workspace">
        <aside className="sidebar">
          <div className="repo-name"><span className="repo-icon">▤</span><div><strong>octo-demo / hello-github</strong><small>公开 · 演示仓库</small></div><span className="chevron">⌄</span></div>
          <div className="sidebar-label">学习路径</div>
          <nav aria-label="GitHub 功能导航">
            {groupedFeatures.map((group) => (
              <div className="nav-group" key={group}>
                {group !== '开始' && <p className="nav-group-label">{group}</p>}
                {visibleFeatures.filter((feature) => feature.group === group).map((feature) => (
                  <button key={feature.id} className={`nav-item ${activeFeature === feature.id ? 'nav-active' : ''}`} onClick={() => setActiveFeature(feature.id)} aria-current={activeFeature === feature.id ? 'page' : undefined}>
                    <span className="nav-icon">{feature.icon}</span>{feature.label}
                    {storySteps.some((step) => step.feature === feature.id && step.done(state)) && <span className="nav-complete">✓</span>}
                  </button>
                ))}
              </div>
            ))}
            {visibleFeatures.length === 0 && <p className="no-results">没有找到功能</p>}
          </nav>
          <div className="sidebar-progress">
            <div className="progress-heading"><span>协作旅程</span><strong>{doneCount}/8</strong></div>
            <div className="progress-track"><span style={{ width: `${doneCount / storySteps.length * 100}%` }} /></div>
            <small>{doneCount === storySteps.length ? '旅程完成，做得好！' : '完成每一步，了解协作流程'}</small>
          </div>
          <button className="reset-button" onClick={resetDemo}>↺ 重置演示</button>
        </aside>

        <main className="main-content">
          <div className="breadcrumbs"><span>octo-demo</span><b>/</b><strong>hello-github</strong><span className="visibility-badge">Public</span></div>
          <div className="page-heading"><div><p className="eyebrow">{current.eyebrow}</p><h1>{current.title}</h1><p className="page-description">{current.description}</p></div><span className="learning-badge">✦ 新手友好</span></div>
          {activeFeature === 'overview' ? <Overview state={state} doneCount={doneCount} nextStep={nextStep} onNavigate={setActiveFeature} onReset={resetDemo} /> : renderFeature()}
          <div className="concept-callout"><span>i</span><p><strong>GitHub 概念</strong>{current.concept}</p></div>
          <footer className="page-footer"><span>演示数据仅保存在当前页面，不会连接真实 GitHub。</span><span>Made for curious beginners ✦</span></footer>
        </main>
      </div>
      {state.notice && <div className="toast" role="status"><span>✓</span>{state.notice}</div>}
    </div>
  )
}

function Overview({ state, doneCount, nextStep, onNavigate, onReset }) {
  const progress = doneCount / storySteps.length * 100
  return (
    <div className="overview-layout">
      <section className="journey-card">
        <div className="journey-top"><div><span className="journey-kicker">GUIDED JOURNEY</span><h2>{nextStep ? `下一步：${nextStep.title}` : '协作旅程完成！'}</h2><p>{nextStep ? '跟着一条简单的产品改进故事，体验从想法到发布的完整流程。' : '你已经走过从创建分支到发布版本的完整协作流程。'}</p></div><div className="journey-illustration"><span>⌘</span><i>↗</i></div></div>
        <div className="journey-progress"><div className="progress-track"><span style={{ width: `${progress}%` }} /></div><span>{doneCount} / {storySteps.length} 步</span></div>
        {nextStep ? <button className="button button-primary" onClick={() => onNavigate(nextStep.feature)}>继续旅程 <span>→</span></button> : <button className="button button-primary" onClick={onReset}>再体验一次 <span>↺</span></button>}
        <div className="steps-preview">{storySteps.map((step, index) => <div key={step.id} className={`step-dot ${step.done(state) ? 'step-done' : ''} ${nextStep?.id === step.id ? 'step-current' : ''}`} title={`${index + 1}. ${step.title}`}>{step.done(state) ? '✓' : index + 1}</div>)}</div>
      </section>
      <section className="overview-cards">
        <button className="feature-card" onClick={() => onNavigate('repository')}><span className="card-icon purple-icon">▤</span><span className="card-content"><strong>项目从仓库开始</strong><small>查看代码、说明和项目活动</small></span><span className="card-arrow">→</span></button>
        <button className="feature-card" onClick={() => onNavigate('issue')}><span className="card-icon green-icon">#</span><span className="card-content"><strong>用 Issue 协作</strong><small>把问题和想法整理成任务</small></span><span className="card-arrow">→</span></button>
        <button className="feature-card" onClick={() => onNavigate('actions')}><span className="card-icon orange-icon">◷</span><span className="card-content"><strong>让自动化帮忙</strong><small>了解 Actions 如何运行检查</small></span><span className="card-arrow">→</span></button>
      </section>
      <div className="overview-note"><span>✦</span><p><strong>边玩边学</strong> 每个页面都有简短解释。所有按钮都会更新模拟仓库状态，你可以放心尝试。</p></div>
    </div>
  )
}

export default App
