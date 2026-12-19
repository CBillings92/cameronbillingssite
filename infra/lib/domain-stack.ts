import * as cdk from 'aws-cdk-lib/core';
import * as route53 from 'aws-cdk-lib/aws-route53';
import { Construct } from 'constructs';

export class DomainStack extends cdk.Stack { // DomainStack custom class extends cdk.Stack class
  // Constructor method for DomainStack class - takes scope, a unique id, and optional props as parameters
  constructor(scope: Construct, id: string, props?: cdk.StackProps) { 
    super(scope, id, props); // Call the constructor of the parent class (cdk.Stack) with the provided parameters

    // The code that defines your stack goes here

    const domainName = 'cameronbillings.com'; // The domain name for the hosted zone

    const hostedZone = new route53.PublicHostedZone(this, 'HostedZone', {
      zoneName: domainName,
      comment: 'HostedZone created by Route53 Registrar',
    });

    hostedZone.applyRemovalPolicy(cdk.RemovalPolicy.RETAIN); // Apply a retain policy to the hosted zone to allow deletion when the stack is deleted
  }
}
