import { Portrait } from '../avatar/Portrait'
import { ArrowRight, Check, ChevronRight, FileVideo2, Play, RotateCcw } from 'lucide-react'
import { External, Footage } from '../heritage/Heritage'
import { law, reference, strands, themes } from '../heritage/origins'
import { seconds } from '../motion/dance'
import { courses } from '../motion/lessons'
import { Importer } from '../practice/Import'
import { Choice, Dialog, Switch } from '../ui/Dialog'
import { Offline } from '../ui/Offline'
import { defaults, lengthText, names, speeds } from './store'
import type { LibraryProps } from './types'

function SettingsBody({ prefs: v, patch: s, modal }: LibraryProps) {
  return (
    <div className="settings-form">
      <div className="prop-line">
        <strong>示范速度</strong>
        <div className="tabs">
          {speeds.map((n) => (
            <button key={n} onClick={() => s({ speed: n })} aria-pressed={v.speed === n}>
              {n === 1 ? '1.0' : n}×
            </button>
          ))}
        </div>
      </div>
      <label className="prop-line">
        <strong>鼓点音量</strong>
        <input
          type="range"
          max="100"
          min="0"
          value={Math.round(v.volume * 100)}
          onChange={(e) => s({ volume: +e.target.value / 100 })}
        />
        <small>{Math.round(v.volume * 100)}%</small>
      </label>
      <Switch
        label="跟练前倒计时"
        note="按播放后等全身入镜，再倒数 3 秒"
        value={v.count}
        change={(count) => s({ count })}
      />
      <Switch
        label="显示关节点"
        note="在镜像上叠加 12 个身体关节点"
        value={v.overlay}
        change={(overlay) => s({ overlay, mirrorOnly: overlay && v.mirrorOnly })}
      />
      <Switch
        label="默认隐藏摄像头画面"
        note="只显示骨架，摄像头仍在工作"
        value={v.mirrorOnly}
        change={(mirrorOnly) => s({ mirrorOnly, overlay: mirrorOnly || v.overlay })}
      />
      <Switch
        label="在本机保存练习记录"
        note="关闭后停止新增。可到练习记录页删除已有汇总。"
        value={v.remember}
        change={(remember) => s({ remember })}
      />
      <Offline />
      <Choice label="版权与隐私说明" change={() => modal('privacy')} />
    </div>
  )
}

function Help({ modal, go }: LibraryProps) {
  return (
    <div className="guide-modal">
      <div className="safety">
        <img src="/xiaobang/welcome.webp" alt="" />
        <span>
          <strong>先空手试一遍</strong>
          留出伸展双臂和侧移的空间。避免硬槌、跳跃和深蹲，疼痛或不适时立刻停下。
        </span>
      </div>
      <Portrait />
      {[
        ['站到镜头中央', '正面朝向摄像头，手机或电脑放稳，双手举起时仍能看到脚。光线从前方照来。'],
        [
          '把示范当作镜子',
          '小棒在画面左侧抬手，你也抬自己的左手。看小狮子点头数拍，再用慢放和分段循环找节奏。',
        ],
        [
          '打开镜头一起练',
          '点击开启摄像头并允许使用，按播放后退到全身入镜的位置。默认会等你站好才开始倒数，也可以点“直接开始”。深色画面上的眼睛按钮只隐藏画面，摄像头关闭键才会停用它。',
        ],
        [
          '叠加参考骨架',
          '镜头右上角的双圆按钮可打开金色虚线参考骨架。绿色代表镜头中的动作。样例中可切换“错开一拍”，观察反馈变化。',
        ],
        [
          '定格练习',
          '开启摄像头或样例后，点击动作拆解旁的定格练习。从第一拍开始，接近后保持 0.7 秒就会换拍。必要时可跳过，定格练习不记成绩。',
        ],
        [
          '跟原课学习',
          '到传承馆打开央视原页，分屏对镜练习。原片只在来源网站播放。自有或获准处理的单人片段可在本机分析。另有改编许可才可用小棒近似重演。',
        ],
      ].map(([t, x], i) => (
        <div className="help-step" key={t}>
          <b>{i + 1}</b>
          <span>
            <strong>{t}</strong>
            {x}
          </span>
        </div>
      ))}
      <p className="help-note">
        电脑端可用空格播放或暂停，用左右键前后移动一拍。若预览窗口无法调用摄像头，请在浏览器新标签页直接打开网址。
      </p>
      <Choice label="相似度如何计算" change={() => modal('rules')} />
      <Choice label="前往传承馆" change={() => go('heritage')} />
    </div>
  )
}

function Rules() {
  return (
    <div className="article-text">
      <h3>看方向和位置，保留自然差异</h3>
      <p>
        以肩、肘、腕、髋、膝、踝共 12
        个点为依据，按躯干长度归一化。对照人体比例的练习轨迹，比较上下臂和腿的方向、手腕相对高度、手脚间距与髋部侧移。金色虚线仅帮助目测，按脚踝中心和肩踝高度对齐。小范围偏差不扣减，允许约四分之一秒的跟随延迟。
      </p>
      <h3>0 到 100 代表什么</h3>
      <p>
        越高表示当前画面中的二维关节与参考位置越接近。站姿练习偏重下肢，手部练习偏重双臂。实时数字经过短时平滑，总结按实际采样计算。各课的合成样例和小棒共用该课的动作脚本，分数高很正常。
      </p>
      <h3>哪些情况会暂停比较</h3>
      <p>
        需要单人正面、躯干和双脚清晰可见。遇到遮挡、距离太远或多人，只给站位提示。完整汇总需至少 5
        次有效采样，分布在至少 4 个四分之一秒时间片内，且占比达到 35%。一段少于 3
        次采样时显示横杠。定格换拍条件为单帧相似度至少 84、手臂与下肢各至少
        74，且无明显偏差提示，连续保持约 0.7 秒。这些阈值是练习设计参数。
      </p>
      <h3>提示“延迟反馈”时</h3>
      <p>
        识别超过 0.35
        秒时按取帧时刻比对，开启关节点后可能显示同一刻的静帧。关闭关节点即可看实时镜像。建议切换到半速。切换进度、暂停或换拍后丢弃旧结果。普通跟练超过
        1.5 秒的结果不计分。
      </p>
      <h3>练习反馈的边界</h3>
      <p>
        前后深度、握槌、力度和脚尖受力难以从单个镜头判断。这些指标仅作自主练习提示，不能评定流派、功底、文化真实性或身体安全。动作细节以传承人指导为准。
      </p>
    </div>
  )
}

function Privacy() {
  return (
    <div className="article-text">
      <h3>原课保留在原平台</h3>
      <p>
        传承馆只整理来源链接、事实索引和本站观察提示。点击后进入外部网站，适用对方的服务条款和隐私政策。本站无传承人代言，不下载、转播、截帧、转写原片，也没有提取其动作轨迹。
      </p>
      <h3>原创课与授权片分开</h3>
      <p>
        英歌少年小棒与小狮子根据参考形象进行三维建模。小棒示范入门动作，小狮子提示节拍。课程使用原创合成鼓点与生成式插画。课名和节拍为入门教学设计，不代表任何队伍的完整套路。样例人物为三维合成人物。课内不使用原课画面、录音或第三方肖像。
      </p>
      <p>
        换成骨架或吉祥物并不自动解决编舞、视听作品、表演者、肖像或个人信息等权利问题。只导入你有权使用和分析的文件。公开发布、训练模型、改编或商业使用须另外核实许可范围。
      </p>
      <h3>摄像头与临时文件</h3>
      <p>
        点击开启后仅请求视频权限。MediaPipe 在浏览器内短时处理画面，本应用只取 12
        个身体关节点，不做人脸识别，不录制、不上传。关闭、切到后台或离开跟练室会停止摄像头。获准改编的单人动作可在本机驱动小棒，镜头深度和槌向不能从关节点还原。授权片通过本地对象地址读取，移除片段或离开跟练室释放临时数据。
      </p>
      <h3>本机记录</h3>
      <p>
        本站在当前浏览器缓存程序和静态素材（在“练习设置”可提前下载，浏览器可能在空间不足时清理），并记住练习设置。练习汇总默认关闭。选择开启后仅保存最近
        200 次有足够证据且实际播放至少 3
        秒的原创课摄像头练习汇总，可在练习记录中导出或删除。共享设备请谨慎开启。部署平台可能记录页面或静态文件的访问日志。
      </p>
      <p>
        建议未成年人由监护人陪同。不满十四周岁儿童须由监护人决定并协助使用。教室、机构或公开活动应事先落实告知、同意、安全和退出机制。
      </p>
      <h3>参考资料与软件许可</h3>
      <div className="origin-links">
        {law.map(([t, url]) => (
          <External key={t} to={url}>
            {t}
          </External>
        ))}
        <External to="/NOTICE.txt">本地依赖与开源许可</External>
      </div>
    </div>
  )
}

export function Modals(p: LibraryProps) {
  const { panel, modal, open, option } = p
  const close = () => modal(null),
    theme = themes[option.course]
  if (panel === 'import') return <Importer {...p} />
  if (panel === 'switch')
    return (
      <Dialog
        title="切换课程"
        close={close}
        body={
          <div className="switcher">
            {courses.map((c, i) => (
              <button
                key={i}
                className={'choose-course' + (option.course === i && !option.clip ? ' picked' : '')}
                onClick={() => open(i)}
              >
                <img src={'/xiaobang/cover' + i + '.webp'} alt="" />
                <span>
                  <small>
                    第{names[i]}课 · {c.level}
                  </small>
                  <strong>{c.name}</strong>
                </span>
                <em>{lengthText(seconds(c))}</em>
                {option.course === i && !option.clip ? (
                  <Check size={18} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </button>
            ))}
          </div>
        }
        footer={
          <>
            <button onClick={() => p.go('lessons')} className="secondary">
              全部课程
            </button>
            <button onClick={() => modal('import')} className="primary">
              <FileVideo2 size={17} />
              用授权片跟练
            </button>
          </>
        }
      />
    )
  if (panel === 'settings')
    return (
      <Dialog
        title="练习设置"
        close={close}
        body={<SettingsBody {...p} />}
        footer={
          <>
            <button className="link left" onClick={() => p.patch({ ...defaults })}>
              <RotateCcw size={14} />
              恢复默认
            </button>
            <button className="primary" onClick={close}>
              完成
            </button>
          </>
        }
      />
    )
  if (panel === 'help')
    return (
      <Dialog
        title="跟练指南"
        close={close}
        body={<Help {...p} />}
        footer={
          <>
            <button className="secondary" onClick={close}>
              知道了
            </button>
            <button
              className="primary"
              onClick={() => open(p.option.clip ? 0 : p.option.course, 'sample')}
            >
              用样例体验
              <Play size={15} />
            </button>
          </>
        }
      />
    )
  if (panel === 'rules')
    return (
      <Dialog
        title="如何评估动作"
        close={close}
        body={<Rules />}
        footer={
          <button className="primary" onClick={close}>
            知道了
          </button>
        }
      />
    )
  if (panel === 'privacy')
    return (
      <Dialog
        title="版权与隐私"
        close={close}
        body={<Privacy />}
        footer={
          <button className="primary" onClick={close}>
            关闭
          </button>
        }
      />
    )
  if (panel === 'source')
    return (
      <Dialog
        title="看原片，听传承人讲英歌"
        wide
        close={close}
        body={
          <div className="related">
            <div className="why">
              <strong>{theme.concept}</strong>
              <p>{theme.fact}</p>
              <p>
                <b>本站设计</b>
                {theme.adapt}
              </p>
            </div>
            <p>以下节目在央视网原页打开，供观察学习。本站课程不代表相关人物或队伍的教学。</p>
            {theme.clips.map((i) => (
              <Footage key={i} i={i} start={p.watch} />
            ))}
            <aside>
              资料延伸　
              <External to={reference(strands[theme.field].project)}>
                中国非遗网 · {strands[theme.field].region}英歌
              </External>
            </aside>
          </div>
        }
        footer={
          <>
            <button className="link left" onClick={() => modal('privacy')}>
              版权与隐私
            </button>
            <button className="primary" onClick={() => p.go('heritage')}>
              浏览传承馆
              <ArrowRight size={16} />
            </button>
          </>
        }
      />
    )
  return null
}
