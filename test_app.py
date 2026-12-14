from app import app

client = app.test_client()

def test_home_status():
    assert client.get("/").status_code == 200

def test_home_has_title():
    assert b"Online Voting App" in client.get("/").data

def test_home_says_live():
    assert b"live" in client.get("/").data

def test_home_is_html():
    assert "text/html" in client.get("/").content_type

def test_health_status():
    assert client.get("/api/health").status_code == 200

def test_health_json():
    assert client.get("/api/health").get_json() == {"status": "ok"}

def test_health_content_type():
    assert "application/json" in client.get("/api/health").content_type

def test_unknown_route_404():
    assert client.get("/nope").status_code == 404

def test_post_home_not_allowed():
    assert client.post("/").status_code == 405

def test_post_health_not_allowed():
    assert client.post("/api/health").status_code == 405
