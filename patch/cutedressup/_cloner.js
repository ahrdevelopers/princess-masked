preroll= new function() {
    this.config= new function() {
        this.loaderObjectName= "preroll";
    }

    this.refetchAd= function(myResumeGameFunction) {
        myResumeGameFunction();
        return new Promise((resolve, reject)=> {
            resolve(true);
        });
    }
}
