 
import Journey from "../../../components/shared/Lessons";
import Summary from "../../../components/ui/Journy";

export default function page() {
  return (
    <div>
   

      <div className="bg-[#F9F9F9] flex flex-col items-center min-h-screen">
        <div className="w-full pt-10 xl:pt-[50px]">
          <Summary />
        </div>{" "}
        <div className="w-full flex justify-center px-4 mt-[40px] pb-10">
          <Journey
            title="Completed lessons"
            className="w-full max-w-[1280px] xl:h-[734px] "
          />
        </div>
      </div>
    </div>
  );
}
