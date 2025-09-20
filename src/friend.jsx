export default function friend({ friend }) {
    console.log(friend)
    const {name ,email} = friend
    return (
        <div className="userCard">
            <h4>Name: {name}</h4>
            <p>Email: {email}</p>

        </div>
    )
}