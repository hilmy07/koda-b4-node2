export default function manual(input) {
  console.log("\n----- Manual -----");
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
}
