type Props={
id?:string;
children:React.ReactNode;
className?:string;
};

export default function Section({
id,
children,
className=""
}:Props){

return(

<section
id={id}
className={`section-space ${className}`}
>

<div className="container">

{children}

</div>

</section>

)

}