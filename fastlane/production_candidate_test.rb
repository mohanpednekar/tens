require 'minitest/autorun'
require_relative 'production_candidate'

class ProductionCandidateTest < Minitest::Test
  Build = Struct.new(:id, :version, :processing_state)
  CANDIDATE = Build.new('apple-build', '211', 'VALID')

  def poll(states, eligible = CANDIDATE, max: 4)
    time = 0
    ProductionCandidate.await_valid(
      version: '26.12.16', number: 211, deadline: max,
      clock: -> { time }, pause: -> { time += 1 },
      lookup: -> { states.length > 1 ? states.shift : states.first },
      eligible_lookup: -> { eligible }
    )
  end

  def test_waits_for_apple_processing_and_returns_the_exact_eligible_build
    candidate = poll([nil, Build.new('apple-build', '211', 'PROCESSING'), CANDIDATE])
    assert_same CANDIDATE, candidate
  end

  def test_a_missing_or_processing_build_never_becomes_a_receipt
    [nil, Build.new('apple-build', '211', 'PROCESSING')].each do |pending|
      error = assert_raises(RuntimeError) { poll([pending]) }
      assert_match(/Timed out.*existing upload/, error.message)
    end
  end

  def test_failed_and_invalid_uploads_are_rejected
    %w[FAILED INVALID].each do |state|
      assert_match(state, assert_raises(RuntimeError) { poll([Build.new('apple-build', '211', state)]) }.message)
    end
  end

  def test_rejects_missing_expired_wrong_and_unprocessed_eligible_matches
    [nil, Build.new('other-build', '211', 'VALID'), Build.new('apple-build', '212', 'VALID'),
     Build.new('apple-build', '211', 'PROCESSING')].each do |mismatch|
      assert_match(/did not confirm/, assert_raises(RuntimeError) { poll([CANDIDATE], mismatch) }.message)
    end
  end

  def test_archive_must_match_bundle_version_and_number
    expected = {
      'CFBundleIdentifier' => 'com.mohanpednekar.tens',
      'CFBundleShortVersionString' => '26.12.16',
      'CFBundleVersion' => '211'
    }
    check = ->(metadata) { ProductionCandidate.verify_archive!(metadata, bundle_id: 'com.mohanpednekar.tens', version: '26.12.16', number: 211) }
    check.call(expected)
    expected.each_key do |field|
      assert_raises(RuntimeError) { check.call(expected.merge(field => 'wrong')) }
    end
    assert_raises(RuntimeError) { check.call({}) }
  end
end
