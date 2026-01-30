/**
 * Hero 区域：首页大标题 + 简介 + 头像
 * 深色主题、渐变色强调、移动端适配（AGENTS.md）
 */

export interface HeroProps {
  /** 主标题 */
  title?: string;
  /** 副标题或一句话介绍 */
  subtitle?: string;
  /** 简介段落 */
  intro?: string;
  /** 头像图片地址，不传则显示占位 */
  avatarSrc?: string;
  /** 头像 alt 文案 */
  avatarAlt?: string;
}

const defaultTitle = '你好，我是创作者';
const defaultSubtitle = '用代码与设计表达想法';
const defaultIntro =
  '这里是个人简介，可以写你的职业、兴趣或一句话介绍。保持简洁，让访客快速了解你。';

export function Hero({
  title = defaultTitle,
  subtitle = defaultSubtitle,
  intro = defaultIntro,
  avatarSrc,
  avatarAlt = '头像',
}: HeroProps) {
  return (
    <section
      className="relative min-h-[85vh] flex flex-col items-center justify-center px-6 py-16 md:py-24 overflow-hidden"
      aria-label="首页介绍"
    >
      {/* 背景渐变光晕（低透明度，作氛围） */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(100%,28rem)] h-72 bg-gradient-to-b from-violet-500/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-gradient-to-t from-cyan-500/15 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* 头像：优先显示图片，无图时占位 */}
        <div className="mb-8 md:mb-10">
          <div className="relative inline-block">
            {/* 渐变色描边环 */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-violet-500 via-cyan-400 to-violet-500 opacity-80 blur-sm" />
            <div className="relative rounded-full p-1 bg-background">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  width={160}
                  height={160}
                  className="w-36 h-36 md:w-40 md:h-40 rounded-full object-cover border-2 border-white/10"
                  loading="eager"
                />
              ) : (
                <div
                  className="w-36 h-36 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/30 flex items-center justify-center border border-white/10"
                  aria-hidden
                >
                  <span className="text-4xl md:text-5xl font-light text-white/60">
                    {title.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 大标题：渐变色文字 */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3">
          <span className="bg-gradient-to-r from-white via-gray-200 to-violet-200 bg-clip-text text-transparent">
            {title}
          </span>
        </h1>

        {/* 副标题：渐变强调 */}
        <p className="text-lg md:text-xl text-cyan-200/90 font-medium mb-4">
          {subtitle}
        </p>

        {/* 简介段落 */}
        <p className="text-gray-400 text-base md:text-lg max-w-xl leading-relaxed">
          {intro}
        </p>
      </div>
    </section>
  );
}
