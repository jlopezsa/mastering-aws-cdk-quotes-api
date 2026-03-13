# Welcome to your CDK TypeScript project

This is a blank project for CDK development with TypeScript.

The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

- `npm run build` compile typescript to js
- `npm run watch` watch for changes and compile
- `npm run test` perform the jest unit tests
- `npx cdk deploy` deploy this stack to your default AWS account/region
- `npx cdk diff` compare deployed stack with current state
- `npx cdk synth` emits the synthesized CloudFormation template

# CLI configuration

### Login

Authenticates you to AWS using the named AWS CLI profile. It opens the AWS Single Sign-On flow so your local machine can get temporary credentials for that account and role.

```bash
$ aws sso login --profile profile_name
```

### Verify you account

Shows which AWS identity is currently associated with that profile.
It returns details such as the AWS account ID, the user or role ARN, and a unique identifier, which is useful to confirm you authenticated into the correct account before running commands like cdk bootstrap or cdk deploy.

```bash
$ aws sts get-caller-identity --profile profile_name
```

# Application init

Creates a new directory named cdk-quotes-api and moves your terminal into that new directory so the next commands run inside the project folder.

```bash
$ mkdir cdk-quotes-api
$ cd cdk-quotes-api
```

Initializes a new AWS CDK application in the current directory using TypeScript. It generates the starter project structure, config files, dependencies, and example CDK code so you can begin defining AWS infrastructure as code.

```bash
$ cdk init app --language typescript
```

Prepares your AWS account and selected region for AWS CDK deployments.
It creates the resources CDK needs behind the scenes, typically an S3 bucket and related IAM (Identity and Access Management) roles, so later commands like cdk deploy can upload assets and provision your stacks successfully.
In AWS, IAM is the service used to control who can access AWS resources and what they are allowed to do. It manages things like:

- Users: individual identities
- Roles: temporary identities used by services or applications
- Policies: rules that define permissions
  Example: IAM can allow a Lambda function to read from DynamoDB, but deny it from deleting S3 buckets.

```bash
$ cdk bootstrap --profile profile_name
```

# Infraestructure

![Lambda Diagram](images/lambda_diagram.png)

# AWS Infraestructure, AWS Regions and Available Zones

![Lambda Diagram aws](images/lambda_diagram_aws.svg)
