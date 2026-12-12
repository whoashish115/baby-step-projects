import dynamic from "next/dynamic";

const CountUp = dynamic(() => import("react-countup"), {
  ssr: false,
});

const Ticker = ({ count, decimal = 0 }) => {
  return (
    <CountUp
      start={0}
      end={count}
      duration={2.5}
      decimals={decimal}
      enableScrollSpy
      scrollSpyOnce
    />
  );
};

export default Ticker;