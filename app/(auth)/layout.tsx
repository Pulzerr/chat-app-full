const AuthLayout = ( {children}: {children: React.ReactNode }) => {
    return ( 
        <div className=" h-full flex items-center justify-center"> 
            {children}
        </div>
     );
}
// This repositions the element of the sign-in and sign-out on the centre of the page
 
export default AuthLayout;