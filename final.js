
class final{
  constructor(correctAnswers,totalamount){
    this.scoreElement=document.querySelector(".score");
    this.againbtn=document.querySelector("#again");
    this.render(correctAnswers,totalamount)
    this.againbtn.addEventListener("click", this.startagain)
  }
  startagain=()=>{
    location.reload();
  }
  render(correctAnswers,totalamount){
  this.scoreElement.innerHTML=`you answered ${correctAnswers} out of ${totalamount} correct`
  }
}
export default final;