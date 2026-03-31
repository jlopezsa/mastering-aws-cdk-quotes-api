import { RemovalPolicy, Stack, StackProps } from "aws-cdk-lib";
import { Construct } from "constructs";
import { Code, Function, Runtime } from "aws-cdk-lib/aws-lambda";
import { join } from "path";
import { RestApi } from "aws-cdk-lib/aws-apigateway";
import * as apigetway from "aws-cdk-lib/aws-apigateway";
import { AttributeType, BillingMode, Table } from "aws-cdk-lib/aws-dynamodb";

export class CdkQuotesApiStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // quotes-tbl is the tabla name
    const table = new Table(this, "quotes-tbl", {
      partitionKey: {
        name: "id",
        type: AttributeType.STRING,
      },
      billingMode: BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.DESTROY,
    });

    const handlerFunction = new Function(this, "quotesHandler", {
      runtime: Runtime.NODEJS_24_X,
      code: Code.fromAsset(join(__dirname, "../lambdas")),
      handler: "app.handler", // It's tha lambda function created in lambdas folder
      environment: {
        MY_TABLE: table.tableName,
      },
    });

    // grant permission
    table.grantReadWriteData(handlerFunction);

    const api = new RestApi(this, "quotes-api", {
      description: "Quotes API description",
    });

    // ../quotes
    const mainPath = api.root.addResource("quotes");

    // quotesHandler is now my Lambda function
    mainPath.addMethod("GET", new apigetway.LambdaIntegration(handlerFunction));
  }
}
