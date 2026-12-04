import Image from "next/image";

type DashbordcontentProps = {
  className?: string; 
  title?: string;
};

export default function Dashbordcontent({
  className = "",
  title = "Recently completed lessons",
}: DashbordcontentProps) {
  const lessons = [
    {
      title: "Neura the Brainy Explorer",
      topic: "Topic: Neural Networks of the Brain",
      subject: "Science",
      duration: "45 mins",
      bg: "bg-[#E5D0FF]",
      icon: "/assets/icon.png",
    },
    {
      title: "Algebrina, the Eq Queen",
      topic: "Topic: Solving Linear Equations",
      subject: "Maths",
      duration: "20 mins",
      bg: "bg-[#FFDA6E]",
      icon: "/assets/icon3.png",
    },
    {
      title: "Luna, Your Grammar Guide",
      topic: "Topic: Mastering Tenses in English",
      subject: "Language",
      duration: "32 mins",
      bg: "bg-[#BDE7FF]",
      icon: "/assets/icon.png",
    },
    {
      title: "Codey, the Logic Hacker",
      topic: "Topic: Intro to If-Else Statements",
      subject: "Coding",
      duration: "30 mins",
      bg: "bg-[#FFC8E4]",
      icon: "/assets/programming.png",
    },
    {
      title: "Memo, the Memory Keeper",
      topic: "Topic: World Wars: Causes & Effects",
      subject: "History",
      duration: "15 mins",
      bg: "bg-[#FFECC8]",
      icon: "/assets/icon1.png",
    },
  ];

  return (
    <div
      className={`min-w-0 flex flex-col gap-[28px] border border-black bg-white
        rounded-[20px] sm:rounded-[30px]
        px-4 pt-5 pb-5
        sm:pl-[30px] sm:pr-[30px] sm:pt-[30px] sm:pb-[40px]
        ${className}`}
    >
      <h2 className="font-bricolage font-bold text-[24px] leading-[30px] sm:text-[30px] sm:leading-[36px]">
        {title}
      </h2>

      {/* ===== Desktop (md+): نفس فيجما → cols (3 أعمدة) + space-between ===== */}
      <div className="hidden md:flex w-full justify-between gap-6">
        {/* col 1: Lessons */}
        <div className="flex flex-col min-w-0">
          <span className="h-7 mb-7 flex items-center text-[14px] lg:text-[18px]">
            Lessons
          </span>
          <div className="flex flex-col gap-[46px]">
            {lessons.map((lesson) => (
              <div
                key={lesson.title}
                className="h-[72px] flex items-center gap-4 min-w-0"
              >
                <div
                  className={`w-[72px] h-[72px] shrink-0 rounded-[10px] flex items-center justify-center ${lesson.bg}`}
                >
                  <Image
                    src={lesson.icon}
                    width={40}
                    height={40}
                    alt={lesson.subject}
                    className="w-10 h-10"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold break-words text-[24px] leading-[30px]">
                    {lesson.title}
                  </h3>
                  <p className="break-words text-[18px] text-[#111111]">
                    {lesson.topic}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* col 2: Subject */}
        <div className="flex flex-col items-start shrink-0">
          <span className="h-7 mb-7 flex items-center text-[14px] lg:text-[18px]">
            Subject
          </span>
          <div className="flex flex-col gap-[46px]">
            {lessons.map((lesson) => (
              <div key={lesson.title} className="h-[72px] flex items-center">
                <span className="w-fit h-8 rounded-[40px] bg-[#151312] text-white text-[14px] px-[14px] flex items-center whitespace-nowrap">
                  {lesson.subject}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* col 3: Duration */}
        <div className="flex flex-col items-end shrink-0">
          <span className="h-7 mb-7 flex items-center text-[14px] lg:text-[18px]">
            Duration
          </span>
          <div className="flex flex-col gap-[46px]">
            {lessons.map((lesson) => (
              <div
                key={lesson.title}
                className="h-[72px] flex items-center justify-end"
              >
                <span className="text-right whitespace-nowrap text-[18px] xl:text-[24px] text-black">
                  {lesson.duration}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Mobile (أقل من md): نفس التصميم القديم ===== */}
      <div className="flex md:hidden flex-1 flex-col justify-between gap-4">
        {lessons.map((lesson) => (
          <div
            key={lesson.title}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3"
          >
            <div className="col-span-2 flex items-center gap-3 sm:gap-4 min-w-0">
              <div
                className={`w-14 h-14 sm:w-[72px] sm:h-[72px] shrink-0 rounded-[10px] flex items-center justify-center ${lesson.bg}`}
              >
                <Image
                  src={lesson.icon}
                  width={40}
                  height={40}
                  alt={lesson.subject}
                  className="w-7 h-7 sm:w-10 sm:h-10"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-bold break-words text-[18px] leading-[24px] sm:text-[24px] sm:leading-[30px]">
                  {lesson.title}
                </h3>
                <p className="break-words text-[14px] sm:text-[18px] text-[#111111]">
                  {lesson.topic}
                </p>
              </div>
            </div>

            <span className="w-fit h-8 rounded-[40px] bg-[#151312] text-white text-[14px] px-[14px] flex items-center whitespace-nowrap">
              {lesson.subject}
            </span>

            <span className="text-right whitespace-nowrap text-[16px] text-black">
              {lesson.duration}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}