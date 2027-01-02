"use strict";
const test=require("node:test"),assert=require("node:assert/strict");
const cert=require("../tools/thn-production-certificate-release");
const host="thehairnarrative.com",type="AWS::CloudFront::Distribution";
function fixture(){
 const tpl={Resources:{Public:{Type:type,Properties:{DistributionConfig:{Aliases:[host],Enabled:false}}}}};
 const templates={Original:tpl,Processed:structuredClone(tpl)};
 const resources=[{LogicalResourceId:"Public",PhysicalResourceId:cert.THN_PUBLIC_DISTRIBUTION,ResourceType:type}];
 const native={DistributionConfig:{Aliases:{Items:[host]},Enabled:false}};
 const error=Object.assign(new Error("production_aws_route53_get_hosted_zone_failed"),{causeCode:"NoSuchHostedZone",cliExitCode:254});
 const missing=(kind,service,operation)=>{
  assert.deepEqual([kind,service,operation],["lookup","route53","get-hosted-zone"]);
  throw error;
 };
 return {templates,resources,native,error,read:(call=missing)=>cert.readRetiredPublicDns(call,templates,resources,native)};
}
test("a retired zone requires explicit absence and a disabled, bound public distribution",()=>{
 const f=fixture();
 assert.deepEqual(f.read(),{zoneState:"retired",host});
 assert.throws(()=>f.read(()=>({HostedZone:{Name:host}})),/retired_zone/);
 for(const change of [{causeCode:"AccessDenied"},{message:"other_failure"},{cliExitCode:1}]){
  const g=fixture();Object.assign(g.error,change);
  assert.throws(()=>g.read(),err=>err===g.error);
 }
});
test("rejects active or changed delivery, aliases, or DNS writers in either template",()=>{
 for(const change of [
  f=>f.native.DistributionConfig.Enabled=true,
  f=>f.resources[0].PhysicalResourceId="other",
  f=>f.native.DistributionConfig.Aliases.Items=["other.example"],
  f=>f.templates.Original.Resources.Public.Properties.DistributionConfig.Enabled=true,
  f=>f.templates.Processed.Resources.Public.Properties.DistributionConfig.Aliases.push("other.example"),
  f=>f.templates.Processed.Resources.Admin={Type:type,Properties:{DistributionConfig:{Aliases:["admin."+host],Enabled:true}}},
  f=>f.templates.Original.Resources.Dns={Type:"AWS::Route53::RecordSet",Properties:{Name:host+"."}},
  f=>f.templates.Processed.Resources.FrontendAliasUpsertThehairnarrative={Type:"Custom::AWS"}
 ]){
  const f=fixture();change(f);assert.throws(()=>f.read(),/retired_zone/);
 }
});
