async function main() {
  const Registry = await ethers.getContractFactory("CertificateRegistry");
  const reg = await Registry.deploy();
  await reg.deployed();
  console.log("Registry deployed to:", reg.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
