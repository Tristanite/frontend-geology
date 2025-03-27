export default function Card() {
  return (
    <div className="w-[300px] h-[150px] flex flex-col bg-orange-400 p-4 rounded-lg shadow-md">
      <div className="font-semibold text-2xl h-[85px] pl-2">
        Geology Division
      </div>
      <div className="flex h-[54px] items-center">
        <div className="w-[54px] flex items-center">
          <img src="" alt="" className="w-10 h-10 bg-black rounded-full" />
        </div>
        <div className="pl-2">
          <p className="text-lg font-medium">LO Delos Reyes</p>
          <p className="text-sm">Chief Mine Geologist</p>
        </div>
      </div>
    </div>
  );
}

