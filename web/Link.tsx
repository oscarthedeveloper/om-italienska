export default function Link({href,...props}){
 const url=href.startsWith('/')?'#'+href:href.startsWith('#')?'#/grammatik'+href:href;
 return <a href={url} {...props}/>;
}
