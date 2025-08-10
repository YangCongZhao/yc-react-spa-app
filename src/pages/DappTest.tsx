import InfoContractABI from '@abis/InfoContract.json';
// import { Contract } from 'ethers';

// eslint-disable-next-line import/extensions
import { InfoContract, InfoContract__factory } from '@/types/ethers-contracts';
import { useEffect, useState } from 'react';
import { BrowserProvider } from 'ethers';
//获取合约的地址
const CONTRACT_ADDRESS = InfoContractABI.networks['5777'].address;
const DappTest = () => {
  const [contract, setContract] = useState<InfoContract | null>(null);

  useEffect(() => {
    const provider = new BrowserProvider(window.ethereum);
    provider
      .getSigner()
      .then(signer => {
        //正常是需要new Contract 创建合约的
        // const contractInstance = new Contract(CONTRACT_ADDRESS, InfoContractABI.abi, signer);
        //typechain生成的ts文件类型封装了一个 创建合约的工程 直接可以使用就可以了
        const contractInstance = InfoContract__factory.connect(CONTRACT_ADDRESS, signer!);
        setContract(contractInstance);
      })
      .catch(err => {
        console.error(err);
      });
  }, []);
  useEffect(() => {
    if (contract) {
      contract.setInfo('hello DappTest', 2);
    }
  }, [contract]);

  return <div>Layout</div>;
};
export default DappTest;
