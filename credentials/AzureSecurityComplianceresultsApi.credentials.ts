import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSecurityComplianceresultsApi implements ICredentialType {
        name = 'N8nDevAzureSecurityComplianceresultsApi';

        displayName = 'Azure Security Complianceresults API';

        icon: Icon = { light: 'file:../nodes/AzureSecurityComplianceresults/azure-security-complianceresults.png', dark: 'file:../nodes/AzureSecurityComplianceresults/azure-security-complianceresults.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Security Complianceresults API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
