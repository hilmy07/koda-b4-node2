import moment from "moment";
import readline from "node:readline";
import manual from "./libra/manual.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Input: ", (input) => {
  const valid = moment(input, "DD-MM-YYYY", true);
  if (valid) {
    console.log("----- Package Moment -----");
    const dateNew = moment(input, "DD-MM-YYYY").format("DD/MM/YYYY");
    console.log(dateNew);
  } else {
    console.log("format salah");
  }
  manual(input);
  rl.close();
});
