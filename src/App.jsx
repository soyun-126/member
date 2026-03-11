import React, { useEffect, useState } from "react";
import "./member.css";

const Member = () => {
    const [users, setUser] = useState([
        { id: 1, username: "user1", email: "user1@gmail.com", password:"1234" },
        { id: 2, username: "user2", email: "user2@gmail.com", password:"4567" },
        { id: 3, username: "user3", email: "user3@gmail.com", password:"7890" },
    ]);

  //회원가입과 로그인 정보 상태 관리
    const [form, setForm]=useState({username:'', email:'', password:''}); //회원가입
    const [loginForm, setLoginForm]=useState({username:'', password:''}); //로그인
  
  //현재 로그인된 사용자 저장
    const [loggedInUser,setLoggedInUser]=useState(null);

  //로그인된 사용자의 회원정보 수정 입력값 => 수정 입력창과 연결된다.
    const [editUserForm,setEditUserForm]=useState({username:"", email:"", password:"",});

    //선택한 게시글(상세보기, 수정할때 선택된 게시글)
    const [selUser1, setSelUser1]=useState(null);

    //클릭할때마다 변화값을 selUser(객체)에 저장
    const selUser=(user)=>{
        setSelUser1(user);  //user : 클릭한 값(객체)
    }

    const [today1, setToday1]=useState("");

    //수정 상태 관리하는 state
    const [modiMode, setModiMode]=useState(false);


    //날짜객체 생성
    const now=new Date();

   //수정한 후 저장버튼 클릭시 -> 선택한 회원을 업데이트 하는 함수 -> 날짜도 변경되므로
    const updateUser=()=>{
        const now=new Date();
        const today1=`${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,"0")}-
        ${(now.getDate()).toString().padStart(2,"0")} 
        ${(now.getHours()).toString().padStart(2,"0")}:${(now.getMinutes()).toString().padStart(2,"0")}`;

        const updatedUsers=users.map((user)=>user.id === selUser1.id ? 
        {...user,
            username:selUser1.username,
            email:selUser1.email,
            date:today1,
         } : user);

        setUser(updatedUsers);


				//해당회원 보여주기 위한 세팅작업 
		setSelUser1({
            ...selUser1,
            username:selUser1.username,
            email:selUser1.email,
            date:today1,
        });

        //수정한 후 저장버튼 클릭후 수정모드 false로 세팅
        setModiMode(false);
        
    }

    const loginUser=()=>{
        const user=users.find(
            (user)=>
                user.username === loginForm.username && user.password === loginForm.password)
        
        if (user) { //로그인 되었다면 로그인된 사용자 정보를 저장
            setLoggedInUser(user);
            setEditUserForm(user); //로그인된 사용자 정보 수정
            setLoginForm({username : "", password : ""})
        }
        else {
            alert('아이디 또는 비밀번호가 틀렸습니다.')
        }
    }

    // //컴포넌트가 마운트 될때만 실행됨 -> 현재 날짜 시간이 today1 에 저장
    useEffect(()=>{
        setToday1(`${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2,"0")}-
        ${(now.getDate()).toString().padStart(2,"0")} 
        ${(now.getHours()).toString().padStart(2,"0")}:${(now.getMinutes()).toString().padStart(2,"0")}`);
    },[]);



    //text창에 제목, 내용을 입력해서 "회원등록!" 이라는 버튼을 클릭하면
    //입력한 새로운 아이디, 이메일이 기존 객체배열에 추가된다.

    //회원 등록하는 함수
    const addUser=()=>{
        if(form.username.trim() && form.email.trim() && form.password.trim()){
            const newUser={
                id:users.length+1,
                ...form
            };
            setUser([...users, newUser])
            //등록 후 공백
            setForm({ username:"", email:"", password:"" })
        }
    };

    //해당 userId가진 게시글 삭제할거임
    //선택한 id와 일치하지 않는 게시글만 남겨서 users 에 저장함
    const deleteUser =(userId)=>{
        //주어진 userId값과 일치하지 않은 게시글만 필터링해서 새 배열 생성
        setUser(users.filter((user1)=>user1.id !== userId));
    };
    useEffect(()=>{
        //선택된 게시물이 있고, 그런데 그 게시물이 현재 게시글 목록에는 없다
        if(selUser1 && !users.some((user)=>user.id === selUser1.id)){
            setSelUser1(null);
        }
        
    },[users,selUser1]); //게시글 목록이 바뀌거나 선택된 게시글이 바뀔때마다 함수 안 실행
    // 게시글 클릭해서 보고있는데,
    // 그 게시물 삭제하면 더이상 게시물이 선택되어있으면 안되니까..null로 세팅

    const logoutUser=()=>{
        setLoggedInUser(null);
    }

    const updateMyInfo=()=>{
        const updateUser=users.map((user)=>user.id===loggedInUser.id?{...user, ...editUserForm}:user);

        setUser(updateUser);
        setLoggedInUser({...loggedInUser, ...editUserForm}); //로그인한 사용자 정보 수정된 값 넣음
        setEditUserForm({username:"",email:"",password:""}); //회원정보수정 버튼 누르고 폼 비어있게 초기화함

        alert('회원정보 수정 완료')
    }

    return (

        // <textarea></textarea>
        <div className='app'>
           <h1>Member</h1>
           

        {!loggedInUser ? (
        <div className="auth-section">
            <h2>회원가입</h2>
            <input type='text' value={form.username} placeholder='아이디 입력' onChange={(e)=>setForm({...form, username:e.target.value})}></input><br></br>
            <input type='email' value={form.email} placeholder='이메일 입력'  onChange={(e)=>setForm({...form, email:e.target.value})}></input>
            <input type="password" value={form.password} placeholder="비밀번호 입력" onChange={(e)=>setForm({...form, password:e.target.value})} />
            <button onClick={addUser}>회원 가입</button>
        </div>
            ) : (

        <>

        <h2>로그인된 사용자 : {loggedInUser.username}</h2>


        {/* 로그아웃 버튼 */}
        <button onClick={logoutUser} className="logoutBtn">
                로그아웃
        </button>
            
        <div className="user-detail">
            <h2>회원 정보 수정</h2>

            <input type="text" value={editUserForm.username} onChange={(e)=>setEditUserForm({...editUserForm, username:e.target.value})} />
            <input type="email" value={editUserForm.email} onChange={(e)=>setEditUserForm({...editUserForm, email:e.target.value})} />
            <input type="password" value={editUserForm.password} onChange={(e)=>setEditUserForm({...editUserForm, password:e.target.value})} />

            <button onClick={updateMyInfo}>회원 정보 수정</button>
        </div>
        </>
        )}


           <div className="auth-section">
                <h2>로그인</h2>
                <input type='text' value={loginForm.username} placeholder='아이디 입력' onChange={(e)=>setLoginForm({...loginForm, username:e.target.value})}></input><br></br>
                <input type="password" value={loginForm.password} placeholder="비밀번호 입력" onChange={(e)=>setLoginForm({...loginForm, password:e.target.value})} />
                <button onClick={loginUser}>로그인</button>
                <h2>{today1}</h2>
                {users.map((user1)=>{  
                    return(
                        <div key={user1.id} className="po-item" onClick={()=>{selUser(user1)}}>
                            <h1>{user1.username}</h1>
                            <p>{user1.email}</p>
                            <button onClick={(e)=>{
                                e.stopPropagation(); //버블링때문에
                                deleteUser(user1.id)}}>삭제</button>
                        </div> //key 속성 왜쓰냐 : React에서 배열 렌더링할때 각 항목 식별하기 위해
                              //상태변화시(어떤항목이 변경, 추가, 삭제되었는지 효율적 파악) 에 dom 업데이트 최적화하기 위해
                    );
                })} 
           </div>
           {selUser1 && (
            <div className="selected-user">
                {modiMode ? (
                    <>                                                           {/*기존 selUser1값 그대로 복사해서 새로운 객체를 만들어
                                                                                  title만 수정한 제목으로 덮어쓰겠다 */}
                        <input type='text' value={selUser1.username} onChange={(e)=>setSelUser1({...selUser1, username:e.target.value})}  />
                        <input value={selUser1.email} onChange={(e)=>setSelUser1({...selUser1, email:e.target.value})} />
                        <button onClick={updateUser}>저장</button>
                    </>
                )  : (
                    <>
                      <h2>{selUser1.username}</h2>  
                      <p>{selUser1.email}</p>
                      <p>{selUser1.date}</p>
                      <button onClick={()=>setModiMode(true)}>수정</button>
                    </>


                )}
            </div>
           )}
           </div>
        )

}


export default Member;
