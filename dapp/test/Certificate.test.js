const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("CertificateRegistry", function () {
  let Registry, reg, owner;
  beforeEach(async () => {
    [owner] = await ethers.getSigners();
    Registry = await ethers.getContractFactory("CertificateRegistry");
    reg = await Registry.deploy();
    await reg.deployed();
  });

  it("issues and verifies a certificate", async () => {
    const id = ethers.utils.formatBytes32String("cert1");
    const holderHash = ethers.utils.keccak256(ethers.utils.toUtf8Bytes("1234|ALI VELI|salt"));
    await reg.issue(id, holderHash, "Completion", "Dept", 0);
    const result = await reg.verify(id, holderHash);
    expect(result[0]).to.equal(true);
  });
});
