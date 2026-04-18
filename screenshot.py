import time, subprocess

interval = 2.5
next_time = time.monotonic()
count = 0

while True:
    filename = f"screenshots/screenshot_{count:04d}.png"
    subprocess.run(["screencapture", "-x", "-R0,0,2880,1864", filename])
    print(f"screenshot {count} taken")
    count += 1

    next_time += interval
    time.sleep(max(0.0, next_time - time.monotonic()))
