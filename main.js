//string compression test
let str = "aaaaaaaaaaaaaaaaaaaaaaaaaaabbbbbcccccccccccdd";
function compressString(s) {
  let result = "";
  let count = 1;
  let currentChar = s[0];
  for (let i = 1; i < s.length; i++) {
    if (s[i] === currentChar) {
      count++;
    } else {
      result += currentChar + count;
      currentChar = s[i];
      count = 1;
    }
  }
  result += currentChar + count;
  return result;
}
console.log(compressString(str));

//cryptocurrency table
const cryptocurrencies = [
  {
    name: "Bitcoin",
    symbol: "BTC",
    founder: "Satoshi Nakamoto",
    launchYear: 2009,
    consensus: "Proof of Work",
    maxSupply: 21000000,
    description:
      "اولین و بزرگ‌ترین ارز دیجیتال غیرمتمرکز که به عنوان طلای دیجیتال شناخته می‌شود.",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    founder: "Vitalik Buterin",
    launchYear: 2015,
    consensus: "Proof of Stake",
    maxSupply: null,
    description:
      "پلتفرم قراردادهای هوشمند که امکان ساخت برنامه‌های غیرمتمرکز (DApps) را فراهم می‌کند.",
  },
  {
    name: "Binance Coin",
    symbol: "BNB",
    founder: "Changpeng Zhao",
    launchYear: 2017,
    consensus: "Proof of Staked Authority",
    maxSupply: 200000000,
    description:
      "توکن بومی صرافی بایننس که برای پرداخت کارمزد و استفاده در اکوسیستم بایننس کاربرد دارد.",
  },
  {
    name: "Cardano",
    symbol: "ADA",
    founder: "Charles Hoskinson",
    launchYear: 2017,
    consensus: "Proof of Stake",
    maxSupply: 45000000000,
    description:
      "پلتفرم بلاکچینی مبتنی بر تحقیقات علمی با تمرکز بر امنیت و مقیاس‌پذیری.",
  },
  {
    name: "Solana",
    symbol: "SOL",
    founder: "Anatoly Yakovenko",
    launchYear: 2020,
    consensus: "Proof of History + Proof of Stake",
    maxSupply: null,
    description:
      "بلاکچینی با سرعت بالا و کارمزد پایین که برای برنامه‌های غیرمتمرکز و NFT محبوب است.",
  },
  {
    name: "Ripple",
    symbol: "XRP",
    founder: "Chris Larsen & Jed McCaleb",
    launchYear: 2012,
    consensus: "Ripple Protocol Consensus Algorithm",
    maxSupply: 100000000000,
    description:
      "پروژه‌ای با تمرکز بر انتقال سریع و کم‌هزینه پول بین بانک‌ها و مؤسسات مالی.",
  },
];
cryptocurrencies.forEach((crypto) => {
  const table = document.getElementById("cryptoTable");
  const row = table.insertRow();
  const nameCell = row.insertCell(0);
  const symbolCell = row.insertCell(1);
  const founderCell = row.insertCell(2);
  const launchYearCell = row.insertCell(3);
  const consensusCell = row.insertCell(4);
  const maxSupplyCell = row.insertCell(5);
  const descriptionCell = row.insertCell(6);

  nameCell.innerHTML = crypto.name;
  symbolCell.innerHTML = crypto.symbol;
  founderCell.innerHTML = crypto.founder;
  launchYearCell.innerHTML = crypto.launchYear;
  consensusCell.innerHTML = crypto.consensus;
  maxSupplyCell.innerHTML = crypto.maxSupply || "Unlimited";
  descriptionCell.innerHTML = crypto.description;
});
