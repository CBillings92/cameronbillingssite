#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { DomainStack } from '../lib/domain-stack';
import { BlogStack } from '../lib/blog-stack';
import { GitHubAccessStack } from '../lib/github-access-stack';

const app = new cdk.App()

function getAWSAccountId(): string {
  const accountId = process.env.CB_AWS_ACCOUNT_ID;
  if (!accountId) {
    throw new Error('CB_AWS_ACCOUNT_ID environment variable is not set');
  }
  return accountId;
}

new DomainStack(app, 'CB-Domain', {
  env: { account: getAWSAccountId(), region: 'us-east-1' },
  terminationProtection: true
})

new BlogStack(app, 'CB-Blog', {
  env: { account: getAWSAccountId(), region: 'us-east-1' }
})

new GitHubAccessStack(app, 'CB-GitHubAccess', {
  env: { account: getAWSAccountId(), region: 'us-east-1' }
})
