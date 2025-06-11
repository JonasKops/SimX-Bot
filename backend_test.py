#!/usr/bin/env python3
import requests
import json
import time
import os
import sys
from datetime import datetime

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.strip().split('=')[1].strip('"\'')
    except Exception as e:
        print(f"Error reading backend URL from .env: {e}")
        sys.exit(1)

# Main test function
def run_tests():
    # Get the backend URL
    backend_url = get_backend_url()
    if not backend_url:
        print("ERROR: Could not find REACT_APP_BACKEND_URL in frontend/.env")
        return False
    
    api_url = f"{backend_url}/api"
    print(f"Testing backend API at: {api_url}")
    
    # Test results tracking
    tests_passed = 0
    tests_failed = 0
    
    # Test 1: Basic connectivity
    print("\n=== Test 1: Basic connectivity ===")
    try:
        response = requests.get(api_url, timeout=10)
        if response.status_code == 200:
            print(f"✅ Basic connectivity test passed: Status code {response.status_code}")
            print(f"Response: {response.json()}")
            tests_passed += 1
        else:
            print(f"❌ Basic connectivity test failed: Status code {response.status_code}")
            print(f"Response: {response.text}")
            tests_failed += 1
    except Exception as e:
        print(f"❌ Basic connectivity test failed with exception: {e}")
        tests_failed += 1
    
    # Test 2: POST /api/status endpoint
    print("\n=== Test 2: POST /api/status endpoint ===")
    try:
        test_data = {"client_name": f"TestClient_{datetime.now().strftime('%Y%m%d_%H%M%S')}"}
        response = requests.post(f"{api_url}/status", json=test_data, timeout=10)
        
        if response.status_code == 200:
            print(f"✅ POST /api/status test passed: Status code {response.status_code}")
            response_data = response.json()
            print(f"Response: {json.dumps(response_data, indent=2)}")
            
            # Verify response structure
            if all(key in response_data for key in ["id", "client_name", "timestamp"]):
                print("✅ Response contains all required fields")
                tests_passed += 1
            else:
                print("❌ Response missing required fields")
                tests_failed += 1
                
            # Save the client_name for the next test
            client_name = response_data["client_name"]
        else:
            print(f"❌ POST /api/status test failed: Status code {response.status_code}")
            print(f"Response: {response.text}")
            tests_failed += 1
    except Exception as e:
        print(f"❌ POST /api/status test failed with exception: {e}")
        tests_failed += 1
    
    # Test 3: GET /api/status endpoint
    print("\n=== Test 3: GET /api/status endpoint ===")
    try:
        # Wait a moment to ensure data is saved
        time.sleep(1)
        
        response = requests.get(f"{api_url}/status", timeout=10)
        
        if response.status_code == 200:
            print(f"✅ GET /api/status test passed: Status code {response.status_code}")
            response_data = response.json()
            
            # Check if we got a list of status checks
            if isinstance(response_data, list):
                print(f"Retrieved {len(response_data)} status checks")
                
                # Check if our test client is in the list
                found = False
                for status in response_data:
                    if 'client_name' in status and status['client_name'] == client_name:
                        found = True
                        break
                
                if found:
                    print(f"✅ Found our test client '{client_name}' in the status list")
                    print(f"MongoDB data persistence verified")
                    tests_passed += 1
                else:
                    print(f"❌ Could not find our test client '{client_name}' in the status list")
                    print(f"MongoDB data persistence test failed")
                    tests_failed += 1
            else:
                print("❌ Response is not a list as expected")
                tests_failed += 1
        else:
            print(f"❌ GET /api/status test failed: Status code {response.status_code}")
            print(f"Response: {response.text}")
            tests_failed += 1
    except Exception as e:
        print(f"❌ GET /api/status test failed with exception: {e}")
        tests_failed += 1
    
    # Test 4: CORS headers
    print("\n=== Test 4: CORS headers ===")
    try:
        # Send an OPTIONS request to check CORS headers
        headers = {
            'Origin': 'http://localhost:3000',
            'Access-Control-Request-Method': 'GET',
            'Access-Control-Request-Headers': 'Content-Type'
        }
        response = requests.options(f"{api_url}/status", headers=headers, timeout=10)
        
        if response.status_code in [200, 204]:
            cors_headers = [
                'Access-Control-Allow-Origin',
                'Access-Control-Allow-Methods',
                'Access-Control-Allow-Headers'
            ]
            
            missing_headers = [header for header in cors_headers if header not in response.headers]
            
            if not missing_headers:
                print("✅ CORS headers test passed")
                print(f"Access-Control-Allow-Origin: {response.headers.get('Access-Control-Allow-Origin')}")
                print(f"Access-Control-Allow-Methods: {response.headers.get('Access-Control-Allow-Methods')}")
                print(f"Access-Control-Allow-Headers: {response.headers.get('Access-Control-Allow-Headers')}")
                tests_passed += 1
            else:
                print(f"❌ CORS headers test failed: Missing headers: {missing_headers}")
                tests_failed += 1
        else:
            print(f"❌ CORS headers test failed: Status code {response.status_code}")
            tests_failed += 1
    except Exception as e:
        print(f"❌ CORS headers test failed with exception: {e}")
        tests_failed += 1
    
    # Summary
    print("\n=== Test Summary ===")
    print(f"Tests passed: {tests_passed}")
    print(f"Tests failed: {tests_failed}")
    
    if tests_failed == 0:
        print("\n✅ All backend tests passed successfully!")
        return True
    else:
        print(f"\n❌ {tests_failed} backend tests failed!")
        return False

if __name__ == "__main__":
    success = run_tests()
    sys.exit(0 if success else 1)