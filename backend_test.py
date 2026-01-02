#!/usr/bin/env python3
"""
Backend API Testing Script for ACAF Website
Tests all public endpoints to verify functionality and data integrity
"""

import requests
import json
import sys
from typing import Dict, Any, List

# Backend URL from frontend environment
BACKEND_URL = "https://folclore-digital.preview.emergentagent.com"
API_BASE = f"{BACKEND_URL}/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    ENDC = '\033[0m'
    BOLD = '\033[1m'

def print_success(message: str):
    print(f"{Colors.GREEN}✓ {message}{Colors.ENDC}")

def print_error(message: str):
    print(f"{Colors.RED}✗ {message}{Colors.ENDC}")

def print_warning(message: str):
    print(f"{Colors.YELLOW}⚠ {message}{Colors.ENDC}")

def print_info(message: str):
    print(f"{Colors.BLUE}ℹ {message}{Colors.ENDC}")

def test_endpoint(method: str, endpoint: str, expected_status: int = 200, data: Dict = None) -> Dict[str, Any]:
    """Test a single endpoint and return results"""
    url = f"{API_BASE}{endpoint}"
    
    try:
        if method.upper() == "GET":
            response = requests.get(url, timeout=30)
        elif method.upper() == "POST":
            response = requests.post(url, json=data, timeout=30)
        else:
            return {"success": False, "error": f"Unsupported method: {method}"}
        
        result = {
            "success": response.status_code == expected_status,
            "status_code": response.status_code,
            "url": url,
            "method": method.upper()
        }
        
        if response.status_code == expected_status:
            try:
                result["data"] = response.json()
                result["data_type"] = type(result["data"]).__name__
                if isinstance(result["data"], list):
                    result["count"] = len(result["data"])
            except json.JSONDecodeError:
                result["data"] = response.text
                result["data_type"] = "text"
        else:
            result["error"] = f"Expected {expected_status}, got {response.status_code}"
            try:
                result["error_detail"] = response.json()
            except:
                result["error_detail"] = response.text
        
        return result
        
    except requests.exceptions.RequestException as e:
        return {
            "success": False,
            "error": f"Request failed: {str(e)}",
            "url": url,
            "method": method.upper()
        }

def validate_activities_data(data: List[Dict]) -> List[str]:
    """Validate activities data structure"""
    issues = []
    
    if not isinstance(data, list):
        issues.append("Activities should be a list")
        return issues
    
    if len(data) != 8:
        issues.append(f"Expected 8 activities, got {len(data)}")
    
    required_fields = ["id", "name", "slug", "short_description", "image", "description"]
    
    for i, activity in enumerate(data):
        for field in required_fields:
            if field not in activity:
                issues.append(f"Activity {i+1} missing field: {field}")
    
    # Check for specific activity
    grupo_etnografico = next((a for a in data if a.get("slug") == "grupo-etnografico"), None)
    if not grupo_etnografico:
        issues.append("Missing 'grupo-etnografico' activity")
    
    return issues

def validate_board_data(data: Dict) -> List[str]:
    """Validate board data structure"""
    issues = []
    
    if not isinstance(data, dict):
        issues.append("Board data should be a dictionary")
        return issues
    
    expected_sections = ["direcao", "fiscal", "assembleia"]
    for section in expected_sections:
        if section not in data:
            issues.append(f"Missing board section: {section}")
        else:
            section_data = data[section]
            if "title" not in section_data:
                issues.append(f"Section {section} missing title")
            if "members" not in section_data:
                issues.append(f"Section {section} missing members")
            elif not isinstance(section_data["members"], list):
                issues.append(f"Section {section} members should be a list")
    
    return issues

def validate_config_data(data: Dict) -> List[str]:
    """Validate site config data"""
    issues = []
    
    if not isinstance(data, dict):
        issues.append("Config should be a dictionary")
        return issues
    
    expected_keys = ["name", "fullName", "description", "address", "email"]
    for key in expected_keys:
        if key not in data:
            issues.append(f"Missing config key: {key}")
    
    return issues

def run_tests():
    """Run all backend API tests"""
    print(f"{Colors.BOLD}🧪 ACAF Backend API Testing{Colors.ENDC}")
    print(f"Testing backend at: {API_BASE}")
    print("=" * 60)
    
    test_results = []
    
    # Test 1: Root endpoint
    print_info("Testing root endpoint...")
    result = test_endpoint("GET", "/")
    test_results.append(("Root endpoint", result))
    
    if result["success"]:
        print_success(f"Root endpoint working - {result['data']}")
    else:
        print_error(f"Root endpoint failed: {result.get('error', 'Unknown error')}")
    
    # Test 2: Activities list
    print_info("Testing activities list...")
    result = test_endpoint("GET", "/activities")
    test_results.append(("Activities list", result))
    
    if result["success"]:
        issues = validate_activities_data(result["data"])
        if issues:
            print_warning(f"Activities data issues: {'; '.join(issues)}")
        else:
            print_success(f"Activities list working - {result['count']} activities found")
    else:
        print_error(f"Activities list failed: {result.get('error', 'Unknown error')}")
    
    # Test 3: Specific activity
    print_info("Testing specific activity (grupo-etnografico)...")
    result = test_endpoint("GET", "/activities/grupo-etnografico")
    test_results.append(("Specific activity", result))
    
    if result["success"]:
        activity = result["data"]
        if activity.get("slug") == "grupo-etnografico":
            print_success("Specific activity working - grupo-etnografico found")
        else:
            print_warning("Activity found but slug doesn't match")
    else:
        print_error(f"Specific activity failed: {result.get('error', 'Unknown error')}")
    
    # Test 4: Events
    print_info("Testing events...")
    result = test_endpoint("GET", "/events")
    test_results.append(("Events", result))
    
    if result["success"]:
        print_success(f"Events working - {result['count']} events found")
    else:
        print_error(f"Events failed: {result.get('error', 'Unknown error')}")
    
    # Test 5: Blog posts
    print_info("Testing blog posts...")
    result = test_endpoint("GET", "/blog")
    test_results.append(("Blog posts", result))
    
    if result["success"]:
        print_success(f"Blog posts working - {result['count']} posts found")
    else:
        print_error(f"Blog posts failed: {result.get('error', 'Unknown error')}")
    
    # Test 6: Board members
    print_info("Testing board members...")
    result = test_endpoint("GET", "/board")
    test_results.append(("Board members", result))
    
    if result["success"]:
        issues = validate_board_data(result["data"])
        if issues:
            print_warning(f"Board data issues: {'; '.join(issues)}")
        else:
            print_success("Board members working - all sections found")
    else:
        print_error(f"Board members failed: {result.get('error', 'Unknown error')}")
    
    # Test 7: Mandates
    print_info("Testing mandates...")
    result = test_endpoint("GET", "/mandates")
    test_results.append(("Mandates", result))
    
    if result["success"]:
        print_success(f"Mandates working - {result['count']} mandates found")
    else:
        print_error(f"Mandates failed: {result.get('error', 'Unknown error')}")
    
    # Test 8: Site config
    print_info("Testing site config...")
    result = test_endpoint("GET", "/config")
    test_results.append(("Site config", result))
    
    if result["success"]:
        issues = validate_config_data(result["data"])
        if issues:
            print_warning(f"Config data issues: {'; '.join(issues)}")
        else:
            print_success("Site config working - all required keys found")
    else:
        print_error(f"Site config failed: {result.get('error', 'Unknown error')}")
    
    # Test 9: Museum items
    print_info("Testing museum items...")
    result = test_endpoint("GET", "/museum")
    test_results.append(("Museum items", result))
    
    if result["success"]:
        print_success(f"Museum items working - {result['count']} items found")
    else:
        print_error(f"Museum items failed: {result.get('error', 'Unknown error')}")
    
    # Test 10: Marchas
    print_info("Testing marchas...")
    result = test_endpoint("GET", "/marchas")
    test_results.append(("Marchas", result))
    
    if result["success"]:
        print_success(f"Marchas working - {result['count']} marchas found")
    else:
        print_error(f"Marchas failed: {result.get('error', 'Unknown error')}")
    
    # Test 11: Contact form submission
    print_info("Testing contact form submission...")
    contact_data = {
        "name": "João Silva",
        "email": "joao.silva@example.com",
        "subject": "Informações sobre atividades",
        "message": "Gostaria de saber mais sobre as atividades do grupo etnográfico."
    }
    result = test_endpoint("POST", "/contact", data=contact_data)
    test_results.append(("Contact form", result))
    
    if result["success"]:
        print_success("Contact form working - message submitted successfully")
    else:
        print_error(f"Contact form failed: {result.get('error', 'Unknown error')}")
    
    # Summary
    print("\n" + "=" * 60)
    print(f"{Colors.BOLD}📊 Test Summary{Colors.ENDC}")
    
    passed = sum(1 for _, result in test_results if result["success"])
    total = len(test_results)
    
    print(f"Total tests: {total}")
    print(f"Passed: {Colors.GREEN}{passed}{Colors.ENDC}")
    print(f"Failed: {Colors.RED}{total - passed}{Colors.ENDC}")
    
    if passed == total:
        print(f"\n{Colors.GREEN}{Colors.BOLD}🎉 All tests passed!{Colors.ENDC}")
        return True
    else:
        print(f"\n{Colors.RED}{Colors.BOLD}❌ Some tests failed{Colors.ENDC}")
        print("\nFailed tests:")
        for name, result in test_results:
            if not result["success"]:
                print(f"  - {name}: {result.get('error', 'Unknown error')}")
        return False

if __name__ == "__main__":
    success = run_tests()
    sys.exit(0 if success else 1)