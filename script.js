// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ["A", "T", "C", "G"];
  return dnaBases[Math.floor(Math.random() * 4)];
};

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = [];
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase());
  }
  return newStrand;
};

//factory func, takes 2 params
const pAequorFactory = (num, arr) => {
  return {
    specimenNum: num,
    dna: arr,
    //first obj method
    mutate() {
      //variable that will return a random dna base
      let randomBase = returnRandBase();
      //getting a random element from the dna strand
      const randomIndex = Math.floor(Math.random() * arr.length);
      //generate new base until its diff from current one.  just need a while loop for this
      let currentBase = arr[randomIndex];
      let newBase = returnRandBase();
      while (newBase === currentBase) {
        newBase = returnRandBase();
      }
      arr[randomIndex] = newBase;
      return arr;
    },
    compareDNA(pAequorFactory2) {
      //for loop iterating thru both arrays
            let identicalBaseAndIndex = [];
                  let count = 0;

     for (let j = 0; j < this.dna.length; j++ ) {
      console.log(this.dna[j], pAequorFactory2.dna[j]);
      //need to check if the base at the same index is the same
      if (this.dna[j] === pAequorFactory2.dna[j]) {
        count++;
      }
     }
     let percentage = (count / this.dna.length) * 100;
     console.log(`specimen #1 and specimen #2 have ${percentage}% in common`);
     }
  };
};
