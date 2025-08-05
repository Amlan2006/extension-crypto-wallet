document.addEventListener('DOMContentLoaded', function() {
    document.getElementById("form").addEventListener("click", handler);
})
function handler(){
    document.getElementById("center").style.display = "flex";

    const privatekey = document.getElementById("private_key").value;
    const amount = document.getElementById("amount").value;
    const address = document.getElementById("address").value;

    test_p = "7d45d0e9ab3e11c876820f440ebd06e9bf28d4d8eb527324a4e07254c94d73b0";
    test_a = "0x15d34AAf54267DB7D7c367839AAf71A00a2C6A65";

    //PROVIDERS
    const provider = new ethers.providers.JsonRpcProvider("https://polygon-amoy.g.alchemy.com/v2/uN2wzBtDjp_LhgPfvsmuo");

    let wallet = new ethers.Wallet(privatekey, provider);

    const tx = {
        to: address,
        value: ethers.utils.parseEther(amount)
    };

    var a = document.getElementById("link");
    a.href = "some link url";

    wallet.sendTransaction(tx).then((txObj)=>{
        console.log("txHash",txObj.hash);
        document.getElementById("center").style.display = "none";
        const a = document.getElementById("link");
        a.href = `https://polygonscan.com/tx/${txObj.hash}`;
        document.getElementById("link").style.display = "block";


    })
}
    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("check_balance").addEventListener("check", checkBalance);
    });

    function checkBalance() {
        document.getElementById("center").style.display = "flex";

        const provider = new ethers.providers.JsonRpcProvider("https://polygon-amoy.g.alchemy.com/v2/uN2wzBtDjp_LhgPfvsmuo");

        const signer = provider.getSigner();
        console.log(signer);

        const address = document.getElementById("address").value;

        provider.getBalance(address).then((balance) => {
            // Convert the balance from wei to ether
            const balanceInEther = ethers.utils.formatEther(balance);
            document.getElementById("check_balance").innerText = `Balance: ${balanceInEther} ETH`;
            console.log("Balance:", balanceInEther);
            document.getElementById("center").style.display = "none";
        });


        }
