
const Pattern = () => {
  return (
    <div
      className="
        md:flex
        absolute inset-0 top-0
        w-full h-full
        bg-no-repeat bg-cover bg-center
        xl:bg-contain xl:-top-[110px]
        -z-10
      "
      style={{
        backgroundImage: "url('/assets/pattern.svg')",
      }}
    />
  );
};

export default Pattern; 