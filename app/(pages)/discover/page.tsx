import Boxs from "../../../components/shared/Boxs";
import DiscoverFilters from "../../../components/shared/DiscoverFilters";
import { getAllCompanions } from "../../../lib/actions/companion.actions";

export default async function DiscoverPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; subject?: string }>;
}) {
  const { search, subject } = await searchParams;
  const companions = await getAllCompanions({ search, subject });

  return (
    <div>
      <main className="bg-[#F9F9F9] min-h-screen pb-10">
        <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-8 xl:px-0 pt-8 sm:pt-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-5">
            <h1 className="font-bricolage font-bold text-[24px] leading-[30px] sm:text-[30px] sm:leading-[36px] tracking-normal">
              Companion Library
            </h1>

            <DiscoverFilters />
          </div>
        </div>

        <Boxs companions={companions} />
      </main>
    </div>
  );
}