function ProfileCard({name,roll,branch}){
    return(
        <div className="container col-lg-5 card card-body">
            <h1 className="text-center text-bg-primary">Profile</h1>
            <div className="text-center">
                <h2>Name : {name}</h2>
                <h2>Roll no : {roll}</h2>
                <h2>Branch : {branch}</h2>
            </div>
        </div>
    );
}
export default ProfileCard;