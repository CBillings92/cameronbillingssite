import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class GitHubAccessStack extends cdk.Stack { // GitHubAccessStack custom class extends cdk.Stack class
  // Constructor method for GitHubAccessStack class - takes scope, a unique id, and optional props as parameters
  constructor(scope: Construct, id: string, props?: cdk.StackProps) { 
    super(scope, id, props); // Call the constructor of the parent class (cdk.Stack) with the provided parameters

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'InfraQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  }
}
