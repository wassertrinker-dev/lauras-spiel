// Serve only this game on an ephemeral loopback port, never the project tree.
import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const html=readFileSync('index.html');let loaded=false;
const server=createServer((req,res)=>{
 if(req.url!=='/lauras-spiel/'){res.writeHead(404);res.end();return}
 loaded=true;res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
});
server.listen(0,'127.0.0.1');await once(server,'listening');
try{
 const url=`http://127.0.0.1:${server.address().port}/lauras-spiel/`;
 const child=spawn(process.execPath,['tests/play.mjs'],{env:{...process.env,GAME_URL:url},stdio:'inherit'});
 const [code]=await once(child,'exit');if(!loaded||code!==0)throw Error('Subpath failed');console.log('PASS /lauras-spiel/');
}finally{server.close()}
