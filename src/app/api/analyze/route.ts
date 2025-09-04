import { NextRequest, NextResponse } from 'next/server';

const WEBHOOK_URL = 'https://n8n.phixlab.com/webhook-test/nutri-analysis';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File;

    if (!image) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!image.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      );
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (image.size > maxSize) {
      return NextResponse.json(
        { error: 'File size must be less than 10MB' },
        { status: 400 }
      );
    }

    // Create form data to send to webhook
    const webhookFormData = new FormData();
    webhookFormData.append('image', image);

    // Send image to webhook
    const webhookResponse = await fetch(WEBHOOK_URL, {
      method: 'POST',
      body: webhookFormData,
    });

    if (!webhookResponse.ok) {
      console.error('Webhook response not ok:', webhookResponse.status, webhookResponse.statusText);
      throw new Error(`Webhook failed with status: ${webhookResponse.status}`);
    }

    const webhookData = await webhookResponse.json();
    console.log('Webhook response:', webhookData);
    
    // Handle different response formats
    let output = null;
    
    // Case 1: Array format [{output: {...}}]
    if (Array.isArray(webhookData)) {
      if (webhookData.length === 0) {
        return NextResponse.json({
          success: false,
          error: 'No analysis results returned',
          message: 'The image could not be analyzed or no food items were detected'
        });
      }
      if (webhookData[0]?.output) {
        output = webhookData[0].output;
      }
    }
    // Case 2: Direct output format {output: {...}}
    else if (webhookData?.output) {
      output = webhookData.output;
    }
    
    if (output && (output.status === true || output.status === 'true')) {
      // Check if food array is empty or missing
      if (!output.food || output.food.length === 0) {
        return NextResponse.json({
          success: false,
          error: 'No food detected',
          message: 'No food items were detected in this image. Please try with a clearer photo of your meal.'
        });
      }
      
      return NextResponse.json({
        success: true,
        data: {
          food: output.food,
          total: output.total,
          recipes: output.recipes || []
        },
        message: 'Analysis completed successfully'
      });
    } else if (output) {
      return NextResponse.json({
        success: false,
        error: 'Analysis failed',
        message: output.message || 'The analysis service could not process this image'
      });
    } else {
      console.error('Unexpected webhook response format:', webhookData);
      return NextResponse.json({
        success: false,
        error: 'Invalid response format',
        message: 'Received unexpected response from analysis service'
      });
    }

  } catch (error) {
    console.error('Analysis error:', error);
    
    return NextResponse.json({
      success: false,
      error: 'Failed to analyze image',
      message: 'Unable to connect to analysis service. Please try again later.',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}