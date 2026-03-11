import { Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { join } from "path";
import { RestApi } from "aws-cdk-lib/aws-apigateway";
import * as apigetway from "aws-cdk-lib/aws-apigateway";

export class CdkQuotesApiStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const getQuotes = new Function(this, "getQuotesLambda", {
      runtime: Runtime.NODEJS_24_X,
      code: Code.fromAsset(join(__dirname, "../lambdas")),
      handler: "getQuotes.handler",
    });

    const api = new RestApi(this, "quotes-api", {
      description: "Quotes API description",
    });

    // ../quotes
    const mainPath = api.root.addResource("quotes");

    // getQoutes is my Lambda function
    mainPath.addMethod("GET", new apigetway.LambdaIntegration(getQuotes));
  }
}
