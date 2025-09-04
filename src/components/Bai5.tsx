export default function Bai5() {
  return (
    <div className="bg-[#d7f2fe] w-[240px] h-[190px] p-[20px] rounded-[8px]">
      <div className="relative  bg-[#b7e8fd] w-[200px] h-[150px] p-[20px]">
        <p className="text-[#0369a1]">Relative parent</p>
        <div className="absolute bottom-0 left-0 bg-[#0ea5e9] text-white rounded-[8px] p-[10px]">
          <p>Absolute child</p>
        </div>
      </div>
    </div>
  );
}
