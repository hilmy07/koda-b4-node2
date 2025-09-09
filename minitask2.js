import moment from "moment";
import readline from "node:readline";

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

  console.log("----- Manual -----");
  if (input[9] && input[2] == "-" && input[5] == "-") {
    console.log(
      input[0],
      input[1],
      "/",
      input[3],
      input[4],
      "/",
      input[6],
      input[7],
      input[8],
      input[9]
    );
  } else {
    console.log("format salah");
  }
  rl.close();
});
