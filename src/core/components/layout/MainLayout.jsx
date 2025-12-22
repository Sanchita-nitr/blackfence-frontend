export default function MainLayout({ top, left, center, right }) {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="px-10 py-4">{top}</div>
      <div className="flex-1 px-5 pt-6">
        <div className="flex h-full justify-center">
          <div className="w-[20%] max-w-[330px] min-w-[260px]">{left}</div>
          <div className=" flex-1 min-w-0 pb-9">{center}</div>
          <div className="w-[20%] max-w-[330px] min-w-[260px]">{right}</div>
        </div>
      </div>
    </div>
  );
}
