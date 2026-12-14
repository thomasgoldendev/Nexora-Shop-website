const Warning = () => {
  return (
    <div className="fixed w-screen bottom-5 flex justify-center text-white z-2">
      <div className="flex max-w-[90vw] flex-col justify-center items-center gap-3 rounded-md px-3 py-2 bg-blue-500/80 text-sm text-center backdrop-blur-sm">
        <span>This website is a demonstration store and is not a real business.</span>
      </div>
    </div>
  );
};

export default Warning;
